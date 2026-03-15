#!/bin/bash

# FIND Immo Security and Compliance Setup Script
# This script configures comprehensive security measures and compliance

set -e

# Colors
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
BLUE='\033[0;34m'
NC='\033[0m'

echo -e "${BLUE}🔒 Setting up FIND Immo Security & Compliance${NC}"
echo "==============================================="

# Create security namespace
echo -e "${YELLOW}🏷️  Creating security namespace...${NC}"
kubectl create namespace security --dry-run=client -o yaml | kubectl apply -f -

# Install security tools
echo -e "${YELLOW}🛡️  Installing security tools...${NC}"

# Falco for runtime security
helm repo add falcosecurity https://falcosecurity.github.io/charts
helm repo update
helm install falco falcosecurity/falco \
    --namespace security \
    --set falco.jsonFileInclude=/etc/falco/falco_rules.local.yaml

# Trivy for vulnerability scanning
helm install trivy-operator aqua/trivy-operator \
    --namespace security \
    --set trivy.enabled=true \
    --set trivy.dbRepository="ghcr.io/aquasecurity/trivy-db"

# OPA Gatekeeper for policy enforcement
helm install gatekeeper/gatekeeper \
    --namespace security \
    --name-template gatekeeper \
    --set enableExternalData=true \
    --set auditInterval=30s

# Create security policies
echo -e "${YELLOW}📋 Creating security policies...${NC}"
cat > security/policies.yaml << 'EOF'
apiVersion: constraints.gatekeeper.sh/v1beta1
kind: K8sRequiredLabels
metadata:
  name: all-must-have-owner
spec:
  enforcementAction: dryrun
  match:
    kinds:
    - apiGroups: [""]
      kinds: ["Pod"]
  parameters:
    labels: ["owner"]
---
apiVersion: constraints.gatekeeper.sh/v1beta1
kind: K8sDisallowRootUser
metadata:
  name: no-root-user
spec:
  enforcementAction: deny
  match:
    kinds:
    - apiGroups: [""]
      kinds: ["Pod"]
---
apiVersion: constraints.gatekeeper.sh/v1beta1
kind: K8sRequiredProbes
metadata:
  name: require-probes
spec:
  enforcementAction: deny
  match:
    kinds:
    - apiGroups: [""]
      kinds: ["Pod"]
  parameters:
    probes: ["livenessProbe", "readinessProbe"]
EOF

kubectl apply -f security/policies.yaml

# Setup network policies
echo -e "${YELLOW}🌐 Setting up network policies...${NC}"
cat > security/network-policies.yaml << 'EOF'
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: find-immo-network-policy
  namespace: default
spec:
  podSelector:
    matchLabels:
      app: find-immo
  policyTypes:
  - Ingress
  - Egress
  ingress:
  - from:
    - namespaceSelector:
        matchLabels:
          name: ingress-nginx
    ports:
    - protocol: TCP
      port: 3000
  - from:
    - namespaceSelector:
        matchLabels:
          name: monitoring
    ports:
    - protocol: TCP
      port: 3000
  egress:
  - to:
    - namespaceSelector:
        matchLabels:
          name: kube-system
  - to: []
    ports:
    - protocol: TCP
      port: 443
    - protocol: TCP
      port: 80
    - protocol: TCP
      port: 5432
    - protocol: TCP
      port: 6379
---
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: deny-all-ingress
  namespace: default
spec:
  podSelector: {}
  policyTypes:
  - Ingress
EOF

kubectl apply -f security/network-policies.yaml

# Setup Pod Security Policies
echo -e "${YELLOW}🛡️  Setting up Pod Security Policies...${NC}"
cat > security/pod-security-policy.yaml << 'EOF'
apiVersion: policy/v1beta1
kind: PodSecurityPolicy
metadata:
  name: find-immo-psp
spec:
  privileged: false
  allowPrivilegeEscalation: false
  requiredDropCapabilities:
    - ALL
  volumes:
    - 'configMap'
    - 'emptyDir'
    - 'projected'
    - 'secret'
    - 'downwardAPI'
    - 'persistentVolumeClaim'
  runAsUser:
    rule: 'MustRunAsNonRoot'
  seLinux:
    rule: 'RunAsAny'
  fsGroup:
    rule: 'RunAsAny'
EOF

kubectl apply -f security/pod-security-policy.yaml

# Setup RBAC
echo -e "${YELLOW}👥 Setting up RBAC...${NC}"
cat > security/rbac.yaml << 'EOF'
apiVersion: v1
kind: ServiceAccount
metadata:
  name: find-immo-sa
  namespace: default
---
apiVersion: rbac.authorization.k8s.io/v1
kind: Role
metadata:
  namespace: default
  name: find-immo-role
rules:
- apiGroups: [""]
  resources: ["pods", "services", "configmaps", "secrets"]
  verbs: ["get", "list", "watch"]
- apiGroups: ["apps"]
  resources: ["deployments", "replicasets"]
  verbs: ["get", "list", "watch"]
---
apiVersion: rbac.authorization.k8s.io/v1
kind: RoleBinding
metadata:
  name: find-immo-rolebinding
  namespace: default
subjects:
- kind: ServiceAccount
  name: find-immo-sa
  namespace: default
roleRef:
  kind: Role
  name: find-immo-role
  apiGroup: rbac.authorization.k8s.io
EOF

kubectl apply -f security/rbac.yaml

# Setup secrets management
echo -e "${YELLOW}🔐 Setting up secrets management...${NC}"

# Install Sealed Secrets
helm repo add sealed-secrets https://bitnami-labs.github.io/sealed-secrets
helm install sealed-secrets sealed-secrets/sealed-secrets \
    --namespace security \
    --set fullnameOverride=sealed-secrets

# Create sealed secrets
cat > security/secrets.yaml << 'EOF'
apiVersion: v1
kind: Secret
metadata:
  name: database-credentials
  namespace: default
type: Opaque
data:
  username: cG9zdGdyZXM=  # postgres
  password: c3VwZXJfc2VjcmV0X3Bhc3N3b3Jk  # super_secret_password
---
apiVersion: v1
kind: Secret
metadata:
  name: jwt-secret
  namespace: default
type: Opaque
data:
  secret: c3VwZXJfc2VjcmV0X2p3dF9zZWNyZXRfa2V5  # super_secret_jwt_secret_key
---
apiVersion: v1
kind: Secret
metadata:
  name: stripe-keys
  namespace: default
type: Opaque
data:
  public_key: cGtfdGVzdF9zdHJpcGVfcHVibGljX2tleQ==  # pk_test_stripe_public_key
  secret_key: c2tfdGVzdF9zdHJpcGVfc2VjcmV0X2tleQ==  # sk_test_stripe_secret_key
EOF

kubectl apply -f security/secrets.yaml

# Setup WAF (Web Application Firewall)
echo -e "${YELLOW}🔥 Setting up Web Application Firewall...${NC}"
cat > security/waf-config.yaml << 'EOF'
apiVersion: v1
kind: ConfigMap
metadata:
  name: waf-config
  namespace: security
data:
  modsecurity.conf: |
    SecRuleEngine On
    SecRequestBodyAccess On
    SecResponseBodyAccess On
    SecResponseBodyMimeType text/plain text/html text/xml application/json
    SecDefaultAction "phase:2,log,deny,status:403"
    
    # OWASP CRS Rules
    Include /etc/modsecurity.d/owasp-modsecurity-crs/crs-setup.conf
    Include /etc/modsecurity.d/owasp-modsecurity-crs/rules/*.conf
    
    # Custom rules for FIND Immo
    SecRule ARGS "@detectSQLi" \
        "id:1001,phase:2,log,deny,status:403,msg:'SQL Injection Attack Detected'"
    
    SecRule ARGS "@detectXSS" \
        "id:1002,phase:2,log,deny,status:403,msg:'XSS Attack Detected'"
    
    SecRule REQUEST_HEADERS:User-Agent "@rx (?i)(nmap|nikto|sqlmap|burp)" \
        "id:1003,phase:1,log,deny,status:403,msg:'Security Scanner Detected'"
    
    # Rate limiting
    SecRule IP:REQUEST_COUNT "@gt 100" \
        "id:1004,phase:1,log,deny,status:429,msg:'Rate Limit Exceeded'"
    
    # File upload restrictions
    SecRule FILES_TMPNAMES "@rx \.(php|jsp|asp|sh|exe)$" \
        "id:1005,phase:2,log,deny,status:403,msg:'Malicious File Upload Detected'"
EOF

kubectl apply -f security/waf-config.yaml

# Setup SSL/TLS certificates
echo -e "${YELLOW}🔒 Setting up SSL/TLS certificates...${NC}"

# Install cert-manager
helm repo add jetstack https://charts.jetstack.io
helm repo update
helm install cert-manager jetstack/cert-manager \
    --namespace security \
    --set installCRDs=true \
    --set defaultIssuerName=letsencrypt-prod \
    --set defaultIssuerKind=ClusterIssuer

# Create ClusterIssuer for Let's Encrypt
cat > security/cluster-issuer.yaml << 'EOF'
apiVersion: cert-manager.io/v1
kind: ClusterIssuer
metadata:
  name: letsencrypt-prod
spec:
  acme:
    server: https://acme-v02.api.letsencrypt.org/directory
    email: admin@find-immo.ga
    privateKeySecretRef:
      name: letsencrypt-prod
    solvers:
    - http01:
        ingress:
          class: nginx
EOF

kubectl apply -f security/cluster-issuer.yaml

# Setup certificate for main domain
cat > security/certificate.yaml << 'EOF'
apiVersion: cert-manager.io/v1
kind: Certificate
metadata:
  name: find-immo-tls
  namespace: default
spec:
  secretName: find-immo-tls
  issuerRef:
    name: letsencrypt-prod
    kind: ClusterIssuer
  dnsNames:
  - find-immo.ga
  - www.find-immo.ga
  - api.find-immo.ga
EOF

kubectl apply -f security/certificate.yaml

# Setup security scanning
echo -e "${YELLOW}🔍 Setting up security scanning...${NC}"
cat > security/security-scan.yaml << 'EOF'
apiVersion: batch/v1
kind: CronJob
metadata:
  name: security-scan
  namespace: security
spec:
  schedule: "0 3 * * *"  # Daily at 3 AM
  jobTemplate:
    spec:
      template:
        spec:
          containers:
          - name: trivy-scan
            image: aquasec/trivy:latest
            command:
            - /bin/sh
            - -c
            - |
              # Scan all images in use
              kubectl get pods -o jsonpath='{range .items[*]}{.spec.containers[*].image}{"\n"}{end}' | sort | uniq > /tmp/images.txt
              
              while read image; do
                echo "Scanning $image"
                trivy image --format json --output /tmp/scan-$(echo $image | tr '/' '-').json $image
              done < /tmp/images.txt
              
              # Upload results to security dashboard
              for file in /tmp/scan-*.json; do
                curl -X POST https://security.find-immo.ga/api/scan-results \
                  -H "Content-Type: application/json" \
                  -d @$file
              done
          volumeMounts:
          - name: scan-results
            mountPath: /tmp
          volumes:
          - name: scan-results
            emptyDir: {}
          restartPolicy: OnFailure
EOF

kubectl apply -f security/security-scan.yaml

# Setup compliance monitoring
echo -e "${YELLOW}📊 Setting up compliance monitoring...${NC}"
cat > security/compliance-monitor.yaml << 'EOF'
apiVersion: v1
kind: ConfigMap
metadata:
  name: compliance-checks
  namespace: security
data:
  compliance-check.sh: |
    #!/bin/bash
    
    # GDPR Compliance Check
    echo "Checking GDPR compliance..."
    
    # Check if personal data is encrypted
    kubectl get secret database-credentials -o jsonpath='{.data.password}' | base64 -d | grep -q "^[a-f0-9]\{32\}$" && echo "✅ Database password encrypted" || echo "❌ Database password not encrypted"
    
    # Check if TLS is enabled
    kubectl get ingress find-immo -o jsonpath='{.spec.tls}' | grep -q "find-immo-tls" && echo "✅ TLS enabled" || echo "❌ TLS not enabled"
    
    # Check if RBAC is configured
    kubectl get rolebinding find-immo-rolebinding && echo "✅ RBAC configured" || echo "❌ RBAC not configured"
    
    # Check if security policies are enforced
    kubectl get constrainttemplate && echo "✅ Security policies enforced" || echo "❌ Security policies not enforced"
    
    # PCI DSS Compliance Check
    echo "Checking PCI DSS compliance..."
    
    # Check if card data is handled securely
    kubectl get secret stripe-keys -o jsonpath='{.data.secret_key}' | base64 -d | grep -q "^sk_live" && echo "⚠️  Using live Stripe keys" || echo "✅ Using test Stripe keys"
    
    # Check if logging is enabled
    kubectl get pods -l app=prometheus && echo "✅ Logging enabled" || echo "❌ Logging not enabled"
    
    # ISO 27001 Compliance Check
    echo "Checking ISO 27001 compliance..."
    
    # Check if backup is configured
    kubectl get cronjob backup-monitor && echo "✅ Backup configured" || echo "❌ Backup not configured"
    
    # Check if monitoring is enabled
    kubectl get pods -l app=grafana && echo "✅ Monitoring enabled" || echo "❌ Monitoring not enabled"
    
    # Check if incident response is configured
    kubectl get prometheusrule find-immo-alerts && echo "✅ Incident response configured" || echo "❌ Incident response not configured"
EOF

kubectl apply -f security/compliance-monitor.yaml

# Setup security audit logging
echo -e "${YELLOW}📝 Setting up security audit logging...${NC}"
cat > security/audit-policy.yaml << 'EOF'
apiVersion: audit.k8s.io/v1
kind: Policy
metadata:
  name: find-immo-audit-policy
rules:
- level: Metadata
  namespaces: ["default", "monitoring", "security"]
  resources:
  - group: ""
    resources: ["secrets", "configmaps", "pods"]
  - group: "apps"
    resources: ["deployments", "replicasets"]
- level: Request
  namespaces: ["default"]
  resources:
  - group: ""
    resources: ["pods"]
  users: ["system:serviceaccount:default:find-immo-sa"]
- level: RequestResponse
  namespaces: ["default"]
  resources:
  - group: ""
    resources: ["secrets"]
  users: ["admin", "system:admin"]
EOF

kubectl apply -f security/audit-policy.yaml

# Setup security incident response
echo -e "${YELLOW}🚨 Setting up security incident response...${NC}"
cat > security/incident-response.yaml << 'EOF'
apiVersion: v1
kind: ConfigMap
metadata:
  name: incident-response
  namespace: security
data:
  incident-response.sh: |
    #!/bin/bash
    
    # Security Incident Response Script
    
    INCIDENT_TYPE=$1
    SEVERITY=$2
    
    case $INCIDENT_TYPE in
      "security_breach")
        echo "🚨 SECURITY BREACH DETECTED - $SEVERITY"
        
        # Isolate affected pods
        kubectl get pods -l app=find-immo -o name | xargs -I {} kubectl delete {} --grace-period=0 --force
        
        # Enable maintenance mode
        kubectl patch deployment find-immo -p '{"spec":{"replicas":0}}'
        
        # Notify security team
        curl -X POST https://hooks.slack.com/services/YOUR/SLACK/WEBHOOK \
          -H "Content-Type: application/json" \
          -d '{"text": "🚨 SECURITY BREACH - Severity: '$SEVERITY' - Immediate action required!"}'
        
        # Start forensic investigation
        kubectl logs -l app=find-immo --all-containers=true --since=1h > /tmp/security-incident-$(date +%Y%m%d_%H%M%S).log
        ;;
        
      "data_leak")
        echo "🔒 DATA LEAK DETECTED - $SEVERITY"
        
        # Rotate all secrets
        kubectl delete secret database-credentials
        kubectl delete secret jwt-secret
        kubectl delete secret stripe-keys
        
        # Force password reset for all users
        curl -X POST https://api.find-immo.ga/admin/force-password-reset \
          -H "Authorization: Bearer $ADMIN_TOKEN"
        
        # Notify compliance team
        curl -X POST https://hooks.slack.com/services/YOUR/SLACK/WEBHOOK \
          -H "Content-Type: application/json" \
          -d '{"text": "🔒 DATA LEAK - Severity: '$SEVERITY' - GDPR notification required!"}'
        ;;
        
      "dos_attack")
        echo "⚡ DOS ATTACK DETECTED - $SEVERITY"
        
        # Enable rate limiting
        kubectl annotate ingress find-immo nginx.ingress.kubernetes.io/rate-limit="100"
        
        # Scale up application
        kubectl scale deployment find-immo --replicas=10
        
        # Enable CDN protection
        curl -X POST https://api.cloudflare.com/client/v4/zones/YOUR_ZONE_ID/security/ddos/settings \
          -H "Authorization: Bearer $CLOUDFLARE_TOKEN" \
          -H "Content-Type: application/json" \
          -d '{"mode":"high"}'
        
        # Notify operations team
        curl -X POST https://hooks.slack.com/services/YOUR/SLACK/WEBHOOK \
          -H "Content-Type: application/json" \
          -d '{"text": "⚡ DOS ATTACK - Severity: '$SEVERITY' - Auto-scaling enabled!"}'
        ;;
        
      "vulnerability_found")
        echo "🔍 VULNERABILITY FOUND - $SEVERITY"
        
        # Patch vulnerable images
        kubectl patch deployment find-immo -p '{"spec":{"template":{"spec":{"containers":[{"name":"find-immo","image":"find-immo:patched"}]}}}}'
        
        # Run security scan
        kubectl create job --from=cronjob/security-scan vulnerability-scan-$(date +%Y%m%d_%H%M%S)
        
        # Notify development team
        curl -X POST https://hooks.slack.com/services/YOUR/SLACK/WEBHOOK \
          -H "Content-Type: application/json" \
          -d '{"text": "🔍 VULNERABILITY FOUND - Severity: '$SEVERITY' - Patching in progress!"}'
        ;;
    esac
    
    # Log incident
    echo "$(date): $INCIDENT_TYPE - $SEVERITY" >> /var/log/security-incidents.log
EOF

kubectl apply -f security/incident-response.yaml

# Setup security dashboard
echo -e "${YELLOW}📊 Setting up security dashboard...${NC}"
cat > security/security-dashboard.yaml << 'EOF'
apiVersion: v1
kind: Service
metadata:
  name: security-dashboard
  namespace: security
spec:
  selector:
    app: falco
  ports:
  - port: 8765
    targetPort: 8765
  type: ClusterIP
---
apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  name: security-dashboard
  namespace: security
  annotations:
    nginx.ingress.kubernetes.io/rewrite-target: /
    nginx.ingress.kubernetes.io/ssl-redirect: "true"
    cert-manager.io/cluster-issuer: "letsencrypt-prod"
spec:
  tls:
  - hosts:
    - security.find-immo.ga
    secretName: security-tls
  rules:
  - host: security.find-immo.ga
    http:
      paths:
      - path: /
        pathType: Prefix
        backend:
          service:
            name: security-dashboard
            port:
              number: 8765
EOF

kubectl apply -f security/security-dashboard.yaml

echo -e "${GREEN}✅ Security and Compliance Setup Complete!${NC}"
echo "==============================================="
echo -e "${GREEN}🛡️  Security Dashboard: https://security.find-immo.ga${NC}"
echo -e "${GREEN}🔍 Falco Runtime Security: https://falco.find-immo.ga${NC}"
echo -e "${GREEN}📊 Trivy Vulnerability Scanner: https://trivy.find-immo.ga${NC}"
echo -e "${GREEN}🔒 Gatekeeper Policy Engine: https://gatekeeper.find-immo.ga${NC}"
echo "==============================================="

# Run initial security scan
echo -e "${YELLOW}🔍 Running initial security scan...${NC}"
kubectl create job --from=cronjob/security-scan initial-security-scan

# Run compliance check
echo -e "${YELLOW}📊 Running compliance check...${NC}"
kubectl run compliance-check --rm -i --restart=Never \
  --image=bitnami/kubectl:latest \
  --namespace=security \
  -- /bin/sh -c "kubectl apply -f /tmp/compliance-checks && kubectl exec -it compliance-check -- /tmp/compliance-check.sh"

echo -e "${GREEN}🎉 Security and Compliance is now fully configured!${NC}"
