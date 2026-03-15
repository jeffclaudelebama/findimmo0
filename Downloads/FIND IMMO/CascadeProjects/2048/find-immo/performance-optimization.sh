#!/bin/bash

# FIND Immo Performance Optimization and Testing Script
# This script optimizes performance and runs comprehensive tests

set -e

# Colors
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
BLUE='\033[0;34m'
NC='\033[0m'

echo -e "${BLUE}⚡ FIND Immo Performance Optimization & Testing${NC}"
echo "==============================================="

# Install performance tools
echo -e "${YELLOW}🔧 Installing performance tools...${NC}"

# Install k6 for load testing
if ! command -v k6 &> /dev/null; then
    echo "Installing k6..."
    sudo gpg -k
    sudo gpg --no-default-keyring --keyring /usr/share/keyrings/k6-archive-keyring.gpg --keyserver hkp://keyserver.ubuntu.com:80 --recv-keys C5AD17C747E3415A3642D57D77C6C491D6AC1D69
    echo "deb [signed-by=/usr/share/keyrings/k6-archive-keyring.gpg] https://dl.k6.io/deb stable main" | sudo tee /etc/apt/sources.list.d/k6.list
    sudo apt-get update
    sudo apt-get install k6
fi

# Install Lighthouse CI
if ! command -v lhci &> /dev/null; then
    echo "Installing Lighthouse CI..."
    npm install -g @lhci/cli
fi

# Install WebPageTest
if ! command -v webpagetest &> /dev/null; then
    echo "Installing WebPageTest..."
    npm install -g webpagetest
fi

# Create performance test configurations
echo -e "${YELLOW}📊 Creating performance test configurations...${NC}"
mkdir -p performance-tests

# Load test configuration
cat > performance-tests/load-test.js << 'EOF'
import http from 'k6/http';
import { check, sleep } from 'k6';
import { Rate } from 'k6/metrics';

export let errorRate = new Rate('errors');

export let options = {
  stages: [
    { duration: '2m', target: 100 }, // Ramp up to 100 users
    { duration: '5m', target: 100 }, // Stay at 100 users
    { duration: '2m', target: 200 }, // Ramp up to 200 users
    { duration: '5m', target: 200 }, // Stay at 200 users
    { duration: '2m', target: 0 },   // Ramp down to 0 users
  ],
  thresholds: {
    http_req_duration: ['p(95)<500'], // 95% of requests under 500ms
    http_req_failed: ['rate<0.1'],     // Error rate below 10%
    errors: ['rate<0.1'],               // Custom error rate below 10%
  },
};

export default function() {
  // Test homepage
  let homeResponse = http.get('https://find-immo.ga');
  check(homeResponse, {
    'homepage status 200': (r) => r.status === 200,
    'homepage response time < 500ms': (r) => r.timings.duration < 500,
  }) || errorRate.add(1);

  // Test property search
  let searchResponse = http.get('https://find-immo.ga/search?city=Libreville&type=appartement');
  check(searchResponse, {
    'search status 200': (r) => r.status === 200,
    'search response time < 800ms': (r) => r.timings.duration < 800,
  }) || errorRate.add(1);

  // Test property details
  let propertyResponse = http.get('https://find-immo.ga/property/1');
  check(propertyResponse, {
    'property status 200': (r) => r.status === 200,
    'property response time < 600ms': (r) => r.timings.duration < 600,
  }) || errorRate.add(1);

  // Test API endpoints
  let apiResponse = http.get('https://find-immo.ga/api/properties');
  check(apiResponse, {
    'api status 200': (r) => r.status === 200,
    'api response time < 300ms': (r) => r.timings.duration < 300,
  }) || errorRate.add(1);

  sleep(1);
}
EOF

# Stress test configuration
cat > performance-tests/stress-test.js << 'EOF'
import http from 'k6/http';
import { check, sleep } from 'k6';
import { Rate } from 'k6/metrics';

export let errorRate = new Rate('errors');

export let options = {
  stages: [
    { duration: '1m', target: 500 },   // Ramp up to 500 users
    { duration: '5m', target: 500 },   // Stay at 500 users
    { duration: '2m', target: 1000 },  // Ramp up to 1000 users
    { duration: '5m', target: 1000 },  // Stay at 1000 users
    { duration: '2m', target: 2000 },  // Ramp up to 2000 users
    { duration: '5m', target: 2000 },  // Stay at 2000 users
    { duration: '2m', target: 0 },     // Ramp down to 0 users
  ],
  thresholds: {
    http_req_duration: ['p(95)<1000'], // 95% of requests under 1s
    http_req_failed: ['rate<0.2'],     // Error rate below 20%
    errors: ['rate<0.2'],               // Custom error rate below 20%
  },
};

export default function() {
  let response = http.get('https://find-immo.ga/api/properties');
  check(response, {
    'status is 200': (r) => r.status === 200,
    'response time < 1000ms': (r) => r.timings.duration < 1000,
  }) || errorRate.add(1);
  
  sleep(0.1);
}
EOF

# Spike test configuration
cat > performance-tests/spike-test.js << 'EOF'
import http from 'k6/http';
import { check, sleep } from 'k6';

export let options = {
  stages: [
    { duration: '10s', target: 100 },   // Ramp up to 100 users
    { duration: '5s', target: 100 },    // Stay at 100 users
    { duration: '10s', target: 5000 },  // Spike to 5000 users
    { duration: '5m', target: 5000 },   // Stay at 5000 users
    { duration: '10s', target: 100 },   // Ramp down to 100 users
    { duration: '5s', target: 0 },      // Ramp down to 0 users
  ],
  thresholds: {
    http_req_duration: ['p(95)<2000'], // 95% of requests under 2s
    http_req_failed: ['rate<0.5'],     // Error rate below 50%
  },
};

export default function() {
  let response = http.get('https://find-immo.ga');
  check(response, {
    'status is 200': (r) => r.status === 200,
    'response time < 2000ms': (r) => r.timings.duration < 2000,
  });
  
  sleep(0.1);
}
EOF

# Lighthouse CI configuration
cat > performance-tests/lighthouserc.js << 'EOF'
module.exports = {
  ci: {
    collect: {
      url: [
        'https://find-immo.ga',
        'https://find-immo.ga/search',
        'https://find-immo.ga/property/1',
        'https://find-immo.ga/dashboard',
      ],
      startServerCommand: 'npm run dev',
      startServerReadyPattern: 'ready',
      startServerReadyTimeout: 30000,
      numberOfRuns: 3,
      settings: {
        chromeFlags: '--no-sandbox --headless',
        preset: 'desktop',
        throttling: {
          rttMs: 40,
          throughputKbps: 10240,
          cpuSlowdownMultiplier: 1,
          requestLatencyMs: 0,
          downloadThroughputKbps: 0,
          uploadThroughputKbps: 0,
        },
      },
    },
    assert: {
      assertions: {
        'categories:performance': ['warn', { minScore: 0.8 }],
        'categories:accessibility': ['error', { minScore: 0.9 }],
        'categories:best-practices': ['warn', { minScore: 0.8 }],
        'categories:seo': ['warn', { minScore: 0.8 }],
        'categories:pwa': 'off',
      },
    },
    upload: {
      target: 'temporary-public-storage',
    },
    server: {
      port: 9009,
      storage: {
        storageMethod: 'sql',
        sqlDatabasePath: './lighthouse-results.sql',
      },
    },
  },
};
EOF

# Create performance optimization configurations
echo -e "${YELLOW}🚀 Creating performance optimization configurations...${NC}"

# Next.js optimization
cat > performance-tests/next.config.performance.js << 'EOF'
/** @type {import('next').NextConfig} */
const nextConfig = {
  // Enable compression
  compress: true,
  
  // Enable image optimization
  images: {
    domains: ['find-immo.ga', 'cdn.find-immo.ga'],
    formats: ['image/webp', 'image/avif'],
    minimumCacheTTL: 60 * 60 * 24 * 30, // 30 days
  },
  
  // Enable SWC minification
  swcMinify: true,
  
  // Enable experimental features
  experimental: {
    optimizeCss: true,
    optimizePackageImports: ['@mui/material', '@mui/icons-material'],
    turbo: {
      rules: {
        '*.svg': {
          loaders: ['@svgr/webpack'],
          as: '*.js',
        },
      },
    },
  },
  
  // Enable caching
  generateEtags: true,
  
  // Enable HTTP/2
  http2: true,
  
  // Enable static optimization
  trailingSlash: false,
  
  // Enable incremental build
  incremental: true,
  
  // Enable production source maps (disabled in production)
  productionBrowserSourceMaps: false,
  
  // Enable React strict mode
  reactStrictMode: true,
  
  // Enable powered by header removal
  poweredByHeader: false,
  
  // Enable custom headers
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
        ],
      },
      {
        source: '/api/(.*)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'no-store, must-revalidate',
          },
        ],
      },
      {
        source: '/_next/static/(.*)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        source: '/images/(.*)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ];
  },
  
  // Enable custom redirects
  async redirects() {
    return [
      {
        source: '/home',
        destination: '/',
        permanent: true,
      },
      {
        source: '/recherche',
        destination: '/search',
        permanent: true,
      },
    ];
  },
  
  // Enable webpack optimizations
  webpack: (config, { isServer }) => {
    if (!isServer) {
      config.resolve.fallback.fs = false;
      config.resolve.fallback.net = false;
      config.resolve.fallback.tls = false;
    }
    
    config.optimization.splitChunks = {
      chunks: 'all',
      cacheGroups: {
        vendor: {
          test: /[\\/]node_modules[\\/]/,
          name: 'vendors',
          chunks: 'all',
        },
      },
    };
    
    return config;
  },
};

module.exports = nextConfig;
EOF

# Database optimization
cat > performance-tests/database-optimization.sql << 'EOF'
-- FIND Immo Database Performance Optimization

-- Create indexes for better query performance
CREATE INDEX CONCURRENTLY idx_properties_location ON properties USING GIN (to_tsvector('french', city || ' ' || neighborhood || ' ' || address));
CREATE INDEX CONCURRENTLY idx_properties_price_range ON properties (price, transaction_type);
CREATE INDEX CONCURRENTLY idx_properties_features ON properties USING GIN (features);
CREATE INDEX CONCURRENTLY idx_properties_coordinates ON properties USING GIST (coordinates);
CREATE INDEX CONCURRENTLY idx_properties_status_updated ON properties (status, updated_at DESC);

-- Create composite indexes for common queries
CREATE INDEX CONCURRENTLY idx_properties_search ON properties (transaction_type, type, city, price, status);
CREATE INDEX CONCURRENTLY idx_properties_popular ON properties (status, views_count DESC, created_at DESC);

-- Create partial indexes for better performance
CREATE INDEX CONCURRENTLY idx_properties_active ON properties (id) WHERE status = 'active';
CREATE INDEX CONCURRENTLY idx_properties_featured ON properties (id) WHERE featured = true;

-- Optimize user queries
CREATE INDEX CONCURRENTLY idx_users_email ON users (email);
CREATE INDEX CONCURRENTLY idx_users_role ON users (role);
CREATE INDEX CONCURRENTLY idx_users_active ON users (id) WHERE is_active = true;

-- Optimize visit queries
CREATE INDEX CONCURRENTLY idx_visits_property_date ON visits (property_id, visit_date DESC);
CREATE INDEX CONCURRENTLY idx_visits_user_property ON visits (user_id, property_id);

-- Optimize message queries
CREATE INDEX CONCURRENTLY idx_messages_conversation ON messages (conversation_id, created_at DESC);
CREATE INDEX CONCURRENTLY idx_messages_user ON messages (sender_id, created_at DESC);

-- Optimize favorite queries
CREATE INDEX CONCURRENTLY idx_favorites_user ON favorites (user_id, property_id);
CREATE INDEX CONCURRENTLY idx_favorites_property ON favorites (property_id, user_id);

-- Create materialized views for complex queries
CREATE MATERIALIZED VIEW mv_property_stats AS
SELECT 
    p.id,
    p.city,
    p.type,
    p.transaction_type,
    COUNT(v.id) as visit_count,
    COUNT(DISTINCT v.user_id) as unique_visitors,
    AVG(p.price) as avg_price,
    MIN(p.price) as min_price,
    MAX(p.price) as max_price
FROM properties p
LEFT JOIN visits v ON p.id = v.property_id
WHERE p.status = 'active'
GROUP BY p.id, p.city, p.type, p.transaction_type;

CREATE INDEX CONCURRENTLY idx_mv_property_stats_city ON mv_property_stats (city);
CREATE INDEX CONCURRENTLY idx_mv_property_stats_type ON mv_property_stats (type);

-- Create function to refresh materialized view
CREATE OR REPLACE FUNCTION refresh_property_stats()
RETURNS void AS $$
BEGIN
    REFRESH MATERIALIZED VIEW CONCURRENTLY mv_property_stats;
END;
$$ LANGUAGE plpgsql;

-- Create trigger to auto-refresh stats
CREATE OR REPLACE FUNCTION auto_refresh_stats()
RETURNS trigger AS $$
BEGIN
    PERFORM pg_notify('refresh_stats', '');
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create index on search vectors for full-text search
CREATE INDEX CONCURRENTLY idx_properties_search_fr ON properties USING GIN (to_tsvector('french', title || ' ' || description));

-- Partition large tables if needed
-- This would be implemented for tables with millions of records

-- Update statistics for better query planning
ANALYZE properties;
ANALYZE users;
ANALYZE visits;
ANALYZE messages;
ANALYZE favorites;

-- Set up connection pooling configuration
-- This would be configured in PostgreSQL config

-- Monitor slow queries
CREATE EXTENSION IF NOT EXISTS pg_stat_statements;

-- Create view for slow query analysis
CREATE VIEW vw_slow_queries AS
SELECT 
    query,
    calls,
    total_time,
    mean_time,
    rows,
    100.0 * shared_blks_hit / nullif(shared_blks_hit + shared_blks_read, 0) AS hit_percent
FROM pg_stat_statements
ORDER BY mean_time DESC
LIMIT 20;
EOF

# Redis optimization
cat > performance-tests/redis-optimization.conf << 'EOF'
# FIND Immo Redis Performance Optimization

# Memory optimization
maxmemory 2gb
maxmemory-policy allkeys-lru
maxmemory-samples 5

# Persistence optimization
save 900 1
save 300 10
save 60 10000

# AOF optimization
appendonly yes
appendfsync everysec
no-appendfsync-on-rewrite no
auto-aof-rewrite-percentage 100
auto-aof-rewrite-min-size 64mb

# Network optimization
tcp-keepalive 300
tcp-backlog 511
timeout 0

# Client optimization
maxclients 10000

# Performance optimization
hash-max-ziplist-entries 512
hash-max-ziplist-value 64
list-max-ziplist-size -2
list-compress-depth 0
set-max-intset-entries 512
zset-max-ziplist-entries 128
zset-max-ziplist-value 64
hll-sparse-max-bytes 3000

# Slow log optimization
slowlog-log-slower-than 10000
slowlog-max-len 128

# Latency monitoring
latency-monitor-threshold 100

# Memory usage optimization
jemalloc-bg-thread yes
dynamic-hz yes
rdb-save-incremental-fsync yes

# Security optimization
protected-mode yes
port 6379
bind 127.0.0.1

# Logging optimization
loglevel notice
syslog-enabled yes

# Replication optimization (if using master-slave)
# replica-serve-stale-data yes
# replica-read-only yes
# repl-diskless-sync no
# repl-diskless-sync-delay 5

# Cluster optimization (if using Redis Cluster)
# cluster-enabled yes
# cluster-config-file nodes.conf
# cluster-node-timeout 15000
# cluster-announce-ip 10.0.0.1
# cluster-announce-port 6379
# cluster-announce-bus-port 16379
EOF

# Run performance tests
echo -e "${YELLOW}🧪 Running performance tests...${NC}"

# Run load test
echo "Running load test..."
k6 run performance-tests/load-test.js --out json=results/load-test-results.json

# Run stress test
echo "Running stress test..."
k6 run performance-tests/stress-test.js --out json=results/stress-test-results.json

# Run spike test
echo "Running spike test..."
k6 run performance-tests/spike-test.js --out json=results/spike-test-results.json

# Run Lighthouse tests
echo "Running Lighthouse tests..."
lhci autorun

# Generate performance report
echo -e "${YELLOW}📊 Generating performance report...${NC}"
cat > performance-tests/generate-report.js << 'EOF'
const fs = require('fs');
const path = require('path');

function generatePerformanceReport() {
  const resultsDir = path.join(__dirname, 'results');
  const reportDir = path.join(__dirname, 'reports');
  
  if (!fs.existsSync(reportDir)) {
    fs.mkdirSync(reportDir);
  }
  
  // Load test results
  const loadTestResults = JSON.parse(fs.readFileSync(path.join(resultsDir, 'load-test-results.json'), 'utf8'));
  const stressTestResults = JSON.parse(fs.readFileSync(path.join(resultsDir, 'stress-test-results.json'), 'utf8'));
  const spikeTestResults = JSON.parse(fs.readFileSync(path.join(resultsDir, 'spike-test-results.json'), 'utf8'));
  
  // Load Lighthouse results
  const lighthouseResults = JSON.parse(fs.readFileSync(path.join(resultsDir, 'lighthouse-results.json'), 'utf8'));
  
  // Generate HTML report
  const htmlReport = `
<!DOCTYPE html>
<html>
<head>
    <title>FIND Immo Performance Report</title>
    <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
    <style>
        body { font-family: Arial, sans-serif; margin: 20px; }
        .section { margin: 20px 0; padding: 20px; border: 1px solid #ddd; border-radius: 5px; }
        .metric { display: inline-block; margin: 10px; padding: 10px; background: #f5f5f5; border-radius: 5px; }
        .good { color: green; }
        .warning { color: orange; }
        .bad { color: red; }
        table { width: 100%; border-collapse: collapse; }
        th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
        th { background-color: #f2f2f2; }
    </style>
</head>
<body>
    <h1>FIND Immo Performance Report</h1>
    <p>Generated on: ${new Date().toISOString()}</p>
    
    <div class="section">
        <h2>Load Test Results</h2>
        <div class="metric">Max Users: 200</div>
        <div class="metric">95th Percentile: ${loadTestResults.metrics.http_req_duration.values['p(95)']}ms</div>
        <div class="metric">Error Rate: ${(loadTestResults.metrics.errors.rate * 100).toFixed(2)}%</div>
        <div class="metric">Total Requests: ${loadTestResults.metrics.http_reqs.count}</div>
    </div>
    
    <div class="section">
        <h2>Stress Test Results</h2>
        <div class="metric">Max Users: 2000</div>
        <div class="metric">95th Percentile: ${stressTestResults.metrics.http_req_duration.values['p(95)']}ms</div>
        <div class="metric">Error Rate: ${(stressTestResults.metrics.errors.rate * 100).toFixed(2)}%</div>
        <div class="metric">Total Requests: ${stressTestResults.metrics.http_reqs.count}</div>
    </div>
    
    <div class="section">
        <h2>Spike Test Results</h2>
        <div class="metric">Max Users: 5000</div>
        <div class="metric">95th Percentile: ${spikeTestResults.metrics.http_req_duration.values['p(95)']}ms</div>
        <div class="metric">Error Rate: ${(spikeTestResults.metrics.errors.rate * 100).toFixed(2)}%</div>
        <div class="metric">Total Requests: ${spikeTestResults.metrics.http_reqs.count}</div>
    </div>
    
    <div class="section">
        <h2>Lighthouse Results</h2>
        <table>
            <tr><th>Category</th><th>Score</th><th>Status</th></tr>
            <tr><td>Performance</td><td>${lighthouseResults.categories.performance.score * 100}</td><td class="${lighthouseResults.categories.performance.score >= 0.8 ? 'good' : lighthouseResults.categories.performance.score >= 0.6 ? 'warning' : 'bad'}">${lighthouseResults.categories.performance.score >= 0.8 ? 'Good' : lighthouseResults.categories.performance.score >= 0.6 ? 'Warning' : 'Bad'}</td></tr>
            <tr><td>Accessibility</td><td>${lighthouseResults.categories.accessibility.score * 100}</td><td class="${lighthouseResults.categories.accessibility.score >= 0.8 ? 'good' : lighthouseResults.categories.accessibility.score >= 0.6 ? 'warning' : 'bad'}">${lighthouseResults.categories.accessibility.score >= 0.8 ? 'Good' : lighthouseResults.categories.accessibility.score >= 0.6 ? 'Warning' : 'Bad'}</td></tr>
            <tr><td>Best Practices</td><td>${lighthouseResults.categories['best-practices'].score * 100}</td><td class="${lighthouseResults.categories['best-practices'].score >= 0.8 ? 'good' : lighthouseResults.categories['best-practices'].score >= 0.6 ? 'warning' : 'bad'}">${lighthouseResults.categories['best-practices'].score >= 0.8 ? 'Good' : lighthouseResults.categories['best-practices'].score >= 0.6 ? 'Warning' : 'Bad'}</td></tr>
            <tr><td>SEO</td><td>${lighthouseResults.categories.seo.score * 100}</td><td class="${lighthouseResults.categories.seo.score >= 0.8 ? 'good' : lighthouseResults.categories.seo.score >= 0.6 ? 'warning' : 'bad'}">${lighthouseResults.categories.seo.score >= 0.8 ? 'Good' : lighthouseResults.categories.seo.score >= 0.6 ? 'Warning' : 'Bad'}</td></tr>
        </table>
    </div>
    
    <div class="section">
        <h2>Recommendations</h2>
        <ul>
            <li>Optimize images for better performance</li>
            <li>Implement better caching strategies</li>
            <li>Consider CDN for static assets</li>
            <li>Optimize database queries</li>
            <li>Implement better error handling</li>
        </ul>
    </div>
</body>
</html>
  `;
  
  fs.writeFileSync(path.join(reportDir, 'performance-report.html'), htmlReport);
  console.log('Performance report generated at reports/performance-report.html');
}

generatePerformanceReport();
EOF

node performance-tests/generate-report.js

# Create performance monitoring dashboard
echo -e "${YELLOW}📊 Creating performance monitoring dashboard...${NC}"
cat > performance-tests/performance-dashboard.yaml << 'EOF'
apiVersion: v1
kind: ConfigMap
metadata:
  name: performance-dashboard
  namespace: monitoring
data:
  dashboard.json: |
    {
      "dashboard": {
        "title": "FIND Immo Performance Dashboard",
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
              },
              {
                "expr": "histogram_quantile(0.50, rate(http_request_duration_seconds_bucket[5m]))",
                "legendFormat": "50th percentile"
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
          },
          {
            "title": "Memory Usage",
            "type": "graph",
            "targets": [
              {
                "expr": "container_memory_usage_bytes / container_spec_memory_limit_bytes",
                "legendFormat": "{{pod}}"
              }
            ]
          },
          {
            "title": "CPU Usage",
            "type": "graph",
            "targets": [
              {
                "expr": "rate(container_cpu_usage_seconds_total[5m]) * 100",
                "legendFormat": "{{pod}}"
              }
            ]
          },
          {
            "title": "Network Traffic",
            "type": "graph",
            "targets": [
              {
                "expr": "rate(container_network_transmit_bytes_total[5m])",
                "legendFormat": "TX {{pod}}"
              },
              {
                "expr": "rate(container_network_receive_bytes_total[5m])",
                "legendFormat": "RX {{pod}}"
              }
            ]
          }
        ]
      }
    }
EOF

kubectl apply -f performance-tests/performance-dashboard.yaml

# Setup automated performance testing
echo -e "${YELLOW"🤖 Setting up automated performance testing...${NC}"
cat > performance-tests/automated-tests.yaml << 'EOF'
apiVersion: batch/v1
kind: CronJob
metadata:
  name: performance-tests
  namespace: monitoring
spec:
  schedule: "0 2 * * *"  # Daily at 2 AM
  jobTemplate:
    spec:
      template:
        spec:
          containers:
          - name: performance-tests
            image: find-immo/performance-tests:latest
            command:
            - /bin/bash
            - -c
            - |
              # Run load test
              k6 run /tests/load-test.js --out json=/results/load-test-$(date +%Y%m%d).json
              
              # Run Lighthouse tests
              lhci autorun --config=/tests/lighthouserc.js
              
              # Upload results to monitoring
              curl -X POST https://monitoring.find-immo.ga/api/performance-results \
                -H "Content-Type: application/json" \
                -d @/results/load-test-$(date +%Y%m%d).json
              
              # Send notification if performance degraded
              if [ $(cat /results/load-test-$(date +%Y%m%d).json | jq '.metrics.http_req_duration.values["p(95)"]') -gt 1000 ]; then
                curl -X POST https://hooks.slack.com/services/YOUR/SLACK/WEBHOOK \
                  -H "Content-Type: application/json" \
                  -d '{"text": "⚠️ Performance degradation detected! 95th percentile > 1s"}'
              fi
            volumeMounts:
            - name: test-results
              mountPath: /results
            volumes:
            - name: test-results
              persistentVolumeClaim:
                claimName: performance-results-pvc
          restartPolicy: OnFailure
---
apiVersion: v1
kind: PersistentVolumeClaim
metadata:
  name: performance-results-pvc
  namespace: monitoring
spec:
  accessModes:
    - ReadWriteOnce
  resources:
    requests:
      storage: 10Gi
EOF

kubectl apply -f performance-tests/automated-tests.yaml

echo -e "${GREEN}✅ Performance Optimization and Testing Setup Complete!${NC}"
echo "==============================================="
echo -e "${GREEN}📊 Performance Report: performance-tests/reports/performance-report.html${NC}"
echo -e "${GREEN}📈 Performance Dashboard: https://grafana.find-immo.ga${NC}"
echo -e "${GREEN}🧪 Test Results: performance-tests/results/${NC}"
echo -e "${GREEN}🤖 Automated Tests: Daily at 2 AM${NC}"
echo "==============================================="

# Run final performance validation
echo -e "${YELLOW}🏥 Running final performance validation...${NC}"
curl -f -s -w "Response Time: %{time_total}s\nHTTP Status: %{http_code}\n" https://find-immo.ga/api/health > /tmp/performance-check.txt
cat /tmp/performance-check.txt

echo -e "${GREEN}🎉 Performance optimization completed successfully!${NC}"
