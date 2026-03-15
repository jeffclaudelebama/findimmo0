#!/bin/bash

# FIND Immo Monitoring Setup Script
# This script sets up comprehensive monitoring for production

set -e

# Colors
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

echo -e "${BLUE}📊 Setting up FIND Immo Monitoring${NC}"
echo "=========================================="

# Environment variables
PROJECT_ID="find-immo-prod"
REGION="europe-west3"
CLUSTER_NAME="find-immo-cluster"

# Create monitoring namespace
echo -e "${YELLOW}🏷️  Creating monitoring namespace...${NC}"
kubectl create namespace monitoring --dry-run=client -o yaml | kubectl apply -f -

# Install Prometheus
echo -e "${YELLOW}📈 Installing Prometheus...${NC}"
helm repo add prometheus-community https://prometheus-community.github.io/helm-charts
helm repo update
helm install prometheus prometheus-community/kube-prometheus-stack \
    --namespace monitoring \
    --set prometheus.prometheusSpec.storageSpec.volumeClaimTemplate.spec.resources.requests.storage=50Gi \
    --set grafana.adminPassword=admin123 \
    --set grafana.ingress.enabled=true \
    --set grafana.ingress.hosts=grafana.find-immo.ga

# Install Loki for log aggregation
echo -e "${YELLOW}📝 Installing Loki for logs...${NC}"
helm repo add grafana https://grafana.github.io/helm-charts
helm install loki grafana/loki-stack \
    --namespace monitoring \
    --set loki.persistence.enabled=true \
    --set loki.persistence.size=20Gi \
    --set promtail.enabled=true

# Install Jaeger for distributed tracing
echo -e "${YELLOW}🔍 Installing Jaeger for tracing...${NC}"
kubectl create namespace observability --dry-run=client -o yaml | kubectl apply -f -
helm install jaeger jaegertracing/jaeger \
    --namespace observability \
    --set provisionDataStore.cassandra=true \
    --set storage.type=cassandra

# Install Elasticsearch and Kibana
echo -e "${YELLOW}🔍 Installing Elasticsearch and Kibana...${NC}"
helm repo add elastic https://helm.elastic.co
helm install elasticsearch elastic/elasticsearch \
    --namespace monitoring \
    --set replicas=3 \
    --set minimumMasterNodes=2 \
    --set volumeClaimTemplate.resources.requests.storage=30Gi

helm install kibana elastic/kibana \
    --namespace monitoring \
    --set service.type=LoadBalancer \
    --set ingress.enabled=true \
    --set ingress.hosts=kibana.find-immo.ga

# Create custom dashboards
echo -e "${YELLOW}📊 Creating custom dashboards...${NC}"
cat > monitoring/grafana-dashboards.json << 'EOF'
{
  "dashboard": {
    "title": "FIND Immo Overview",
    "panels": [
      {
        "title": "Request Rate",
        "type": "graph",
        "targets": [
          {
            "expr": "rate(http_requests_total[5m])",
            "legendFormat": "{{method}} {{status}}"
          }
        ]
      },
      {
        "title": "Response Time",
        "type": "graph",
        "targets": [
          {
            "expr": "histogram_quantile(0.95, rate(http_request_duration_seconds_bucket[5m]))",
            "legendFormat": "95th percentile"
          }
        ]
      },
      {
        "title": "Error Rate",
        "type": "singlestat",
        "targets": [
          {
            "expr": "rate(http_requests_total{status=~\"5..\"}[5m]) / rate(http_requests_total[5m])",
            "legendFormat": "Error Rate"
          }
        ]
      },
      {
        "title": "Database Connections",
        "type": "graph",
        "targets": [
          {
            "expr": "pg_stat_database_numbackends",
            "legendFormat": "Active Connections"
          }
        ]
      },
      {
        "title": "Cache Hit Rate",
        "type": "singlestat",
        "targets": [
          {
            "expr": "redis_cache_hits / (redis_cache_hits + redis_cache_misses)",
            "legendFormat": "Hit Rate"
          }
        ]
      }
    ]
  }
}
EOF

# Apply custom dashboards
kubectl apply -f monitoring/grafana-dashboards.json

# Setup alerts
echo -e "${YELLOW}🚨 Setting up alerts...${NC}"
cat > monitoring/alerts.yaml << 'EOF'
apiVersion: monitoring.coreos.com/v1
kind: PrometheusRule
metadata:
  name: find-immo-alerts
  namespace: monitoring
spec:
  groups:
  - name: find-immo.rules
    rules:
    - alert: HighErrorRate
      expr: rate(http_requests_total{status=~"5.."}[5m]) / rate(http_requests_total[5m]) > 0.05
      for: 5m
      labels:
        severity: critical
      annotations:
        summary: "High error rate detected"
        description: "Error rate is {{ $value | humanizePercentage }} for {{ $labels.job }}"
    
    - alert: HighResponseTime
      expr: histogram_quantile(0.95, rate(http_request_duration_seconds_bucket[5m])) > 2
      for: 5m
      labels:
        severity: warning
      annotations:
        summary: "High response time detected"
        description: "95th percentile response time is {{ $value }}s for {{ $labels.job }}"
    
    - alert: DatabaseConnectionsHigh
      expr: pg_stat_database_numbackends > 80
      for: 5m
      labels:
        severity: warning
      annotations:
        summary: "High database connections"
        description: "Database has {{ $value }} active connections"
    
    - alert: PodCrashLooping
      expr: rate(kube_pod_container_status_restarts_total[15m]) > 0
      for: 5m
      labels:
        severity: critical
      annotations:
        summary: "Pod is crash looping"
        description: "Pod {{ $labels.pod }} in namespace {{ $labels.namespace }} is crash looping"
    
    - alert: HighMemoryUsage
      expr: container_memory_usage_bytes / container_spec_memory_limit_bytes > 0.9
      for: 5m
      labels:
        severity: warning
      annotations:
        summary: "High memory usage"
        description: "Memory usage is {{ $value | humanizePercentage }} for {{ $labels.pod }}"
    
    - alert: HighCPUUsage
      expr: rate(container_cpu_usage_seconds_total[5m]) / container_spec_cpu_quota * 100 > 80
      for: 5m
      labels:
        severity: warning
      annotations:
        summary: "High CPU usage"
        description: "CPU usage is {{ $value }}% for {{ $labels.pod }}"
EOF

kubectl apply -f monitoring/alerts.yaml

# Setup Slack webhook for alerts
echo -e "${YELLOW}📱 Setting up Slack notifications...${NC}"
cat > monitoring/slack-webhook.yaml << 'EOF'
apiVersion: v1
kind: Secret
metadata:
  name: slack-webhook
  namespace: monitoring
type: Opaque
stringData:
  url: "https://hooks.slack.com/services/YOUR/SLACK/WEBHOOK"
---
apiVersion: monitoring.coreos.com/v1
kind: AlertmanagerConfig
metadata:
  name: slack-alerts
  namespace: monitoring
spec:
  receivers:
  - name: slack-receiver
    slackConfigs:
    - channel: "#alerts"
      sendResolved: true
      title: "{{ .CommonLabels.alertname }}"
      text: "{{ range .Alerts }}{{ .Annotations.description }}{{ end }}"
  route:
    groupBy: ['alertname']
    groupWait: 10s
    groupInterval: 10s
    repeatInterval: 1h
    receiver: slack-receiver
EOF

kubectl apply -f monitoring/slack-webhook.yaml

# Install New Relic for APM
echo -e "${YELLOW}🔧 Installing New Relic APM...${NC}"
kubectl create namespace newrelic --dry-run=client -o yaml | kubectl apply -f -
helm install new-relic-bundle newrelic/nri-bundle \
    --namespace newrelic \
    --set global.licenseKey=YOUR_NEW_RELIC_LICENSE_KEY \
    --set global.cluster=production \
    --set newrelic-infrastructure.privileged=true

# Setup log aggregation with Fluent Bit
echo -e "${YELLOW}📄 Setting up log aggregation...${NC}"
cat > monitoring/fluent-bit-config.yaml << 'EOF'
apiVersion: v1
kind: ConfigMap
metadata:
  name: fluent-bit-config
  namespace: monitoring
data:
  fluent-bit.conf: |
    [SERVICE]
        Flush         1
        Log_Level     info
        Daemon        off
        Parsers_File  parsers.conf
        HTTP_Server   On
        HTTP_Listen   0.0.0.0
        HTTP_Port     2020

    [INPUT]
        Name              tail
        Path              /var/log/containers/*.log
        Parser            docker
        Tag               kube.*
        Refresh_Interval  5
        Mem_Buf_Limit     50MB
        Skip_Long_Lines   On

    [FILTER]
        Name                kubernetes
        Match               kube.*
        Kube_URL            https://kubernetes.default.svc:443
        Kube_CA_File        /var/run/secrets/kubernetes.io/serviceaccount/ca.crt
        Kube_Token_File     /var/run/secrets/kubernetes.io/serviceaccount/token
        Kube_Tag_Prefix     kube.var.log.containers.
        Merge_Log           On
        Keep_Log            Off
        K8S-Logging.Parser  On
        K8S-Logging.Exclude On

    [OUTPUT]
        Name  loki
        Match *
        Url   http://loki.monitoring.svc.cluster.local:3100/loki/api/v1/push
        Batch 20
        Labels job=fluent-bit
EOF

kubectl apply -f monitoring/fluent-bit-config.yaml

# Create Service Monitor for application
echo -e "${YELLOW}🔍 Creating Service Monitor...${NC}"
cat > monitoring/service-monitor.yaml << 'EOF'
apiVersion: monitoring.coreos.com/v1
kind: ServiceMonitor
metadata:
  name: find-immo-metrics
  namespace: monitoring
spec:
  selector:
    matchLabels:
      app: find-immo
  endpoints:
  - port: metrics
    interval: 30s
    path: /api/metrics
EOF

kubectl apply -f monitoring/service-monitor.yaml

# Setup backup monitoring
echo -e "${YELLOW}💾 Setting up backup monitoring...${NC}"
cat > monitoring/backup-monitor.yaml << 'EOF'
apiVersion: batch/v1
kind: CronJob
metadata:
  name: backup-monitor
  namespace: monitoring
spec:
  schedule: "0 2 * * *"  # Daily at 2 AM
  jobTemplate:
    spec:
      template:
        spec:
          containers:
          - name: backup-check
            image: postgres:15
            command:
            - /bin/bash
            - -c
            - |
              # Check database backup
              pg_dump --host=$DB_HOST --username=$DB_USER --format=custom $DB_NAME > /tmp/backup.sql
              
              # Upload to S3
              aws s3 cp /tmp/backup.sql s3://find-immo-backups/$(date +%Y%m%d_%H%M%S).sql
              
              # Clean old backups
              aws s3 ls s3://find-immo-backups/ | while read -r line; do
                createDate=$(echo $line | awk '{print $1" "$2}')
                createDate=$(date -d "$createDate" +%s)
                olderThan=$(date -d "7 days ago" +%s)
                if [[ $createDate -lt $olderThan ]]; then
                  fileName=$(echo $line | awk '{print $4}')
                  aws s3 rm s3://find-immo-backups/$fileName
                fi
              done
            env:
            - name: DB_HOST
              value: "postgres-service"
            - name: DB_USER
              valueFrom:
                secretKeyRef:
                  name: postgres-secret
                  key: username
            - name: DB_NAME
              value: "find_immo"
            - name: AWS_ACCESS_KEY_ID
              valueFrom:
                secretKeyRef:
                  name: aws-credentials
                  key: access-key-id
            - name: AWS_SECRET_ACCESS_KEY
              valueFrom:
                secretKeyRef:
                  name: aws-credentials
                  key: secret-access-key
          restartPolicy: OnFailure
EOF

kubectl apply -f monitoring/backup-monitor.yaml

# Performance monitoring setup
echo -e "${YELLOW}⚡ Setting up performance monitoring...${NC}"
cat > monitoring/performance-monitor.yaml << 'EOF'
apiVersion: v1
kind: ConfigMap
metadata:
  name: performance-scripts
  namespace: monitoring
data:
  performance-test.sh: |
    #!/bin/bash
    # Performance test script
    
    # Load test with k6
    k6 run --vus 10 --duration 30s --out json=performance-results.json << 'EOF'
    import http from 'k6/http';
    import { check, sleep } from 'k6';

    export let options = {
      thresholds: {
        http_req_duration: ['p(95)<500'],
        http_req_failed: ['rate<0.1'],
      },
    };

    export default function() {
      let response = http.get('https://find-immo.ga');
      check(response, {
        'status was 200': (r) => r.status == 200,
        'response time < 500ms': (r) => r.timings.duration < 500,
      });
      sleep(1);
    }
    EOF
    
    # Upload results to monitoring
    curl -X POST https://monitoring.find-immo.ga/api/performance \
      -H "Content-Type: application/json" \
      -d @performance-results.json
EOF

kubectl apply -f monitoring/performance-monitor.yaml

# Create monitoring dashboard URLs
echo -e "${GREEN}📊 Monitoring Setup Complete!${NC}"
echo "=========================================="
echo -e "${GREEN}📈 Grafana Dashboard: https://grafana.find-immo.ga${NC}"
echo -e "${GREEN}🔍 Kibana Logs: https://kibana.find-immo.ga${NC}"
echo -e "${GREEN}📱 Slack Alerts: #find-immo-alerts${NC}"
echo -e "${GREEN}🔧 New Relic APM: https://one.newrelic.com${NC}"
echo "=========================================="

# Setup monitoring health check
echo -e "${YELLOW}🏥 Setting up monitoring health check...${NC}"
cat > monitoring/health-check.yaml << 'EOF'
apiVersion: v1
kind: Service
metadata:
  name: monitoring-health
  namespace: monitoring
spec:
  selector:
    app: prometheus
  ports:
  - port: 9090
    targetPort: 9090
  type: ClusterIP
---
apiVersion: v1
kind: Service
metadata:
  name: grafana-health
  namespace: monitoring
spec:
  selector:
    app: grafana
  ports:
  - port: 3000
    targetPort: 3000
  type: ClusterIP
EOF

kubectl apply -f monitoring/health-check.yaml

echo -e "${GREEN}✅ Monitoring setup completed successfully!${NC}"
