#!/bin/bash

# FIND Immo Production Deployment Script
# This script automates the deployment process to production

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Configuration
APP_NAME="find-immo"
ENVIRONMENT="production"
BRANCH="main"
DOMAIN="find-immo.ga"

echo -e "${BLUE}🚀 Starting FIND Immo Production Deployment${NC}"
echo "=================================================="

# Check if we're on the correct branch
if [ "$(git branch --show-current)" != "$BRANCH" ]; then
    echo -e "${RED}❌ Error: Not on $BRANCH branch${NC}"
    echo "Please switch to $BRANCH branch before deploying"
    exit 1
fi

# Pull latest changes
echo -e "${YELLOW}📥 Pulling latest changes...${NC}"
git pull origin $BRANCH

# Check for uncommitted changes
if [ -n "$(git status --porcelain)" ]; then
    echo -e "${RED}❌ Error: Uncommitted changes detected${NC}"
    echo "Please commit or stash changes before deploying"
    exit 1
fi

# Run tests
echo -e "${YELLOW}🧪 Running tests...${NC}"
npm run test:ci
if [ $? -ne 0 ]; then
    echo -e "${RED}❌ Tests failed${NC}"
    exit 1
fi

# Build the application
echo -e "${YELLOW}🔨 Building application...${NC}"
npm run build
if [ $? -ne 0 ]; then
    echo -e "${RED}❌ Build failed${NC}"
    exit 1
fi

# Type checking
echo -e "${YELLOW}🔍 Type checking...${NC}"
npm run type-check
if [ $? -ne 0 ]; then
    echo -e "${RED}❌ Type checking failed${NC}"
    exit 1
fi

# Linting
echo -e "${YELLOW}🔧 Linting code...${NC}"
npm run lint
if [ $? -ne 0 ]; then
    echo -e "${RED}❌ Linting failed${NC}"
    exit 1
fi

# Security audit
echo -e "${YELLOW}🔒 Running security audit...${NC}"
npm audit --audit-level high
if [ $? -ne 0 ]; then
    echo -e "${RED}❌ Security audit failed${NC}"
    exit 1
fi

# Check environment variables
echo -e "${YELLOW}🔧 Checking environment variables...${NC}"
if [ ! -f ".env.production" ]; then
    echo -e "${RED}❌ Error: .env.production file not found${NC}"
    echo "Please create .env.production file with production environment variables"
    exit 1
fi

# Backup current deployment (if exists)
echo -e "${YELLOW}💾 Creating backup...${NC}"
BACKUP_DIR="backups/$(date +%Y%m%d_%H%M%S)"
mkdir -p $BACKUP_DIR
if [ -d ".next" ]; then
    cp -r .next $BACKUP_DIR/
fi

# Deploy to Vercel
echo -e "${YELLOW}🚀 Deploying to Vercel...${NC}"
vercel --prod --confirm
if [ $? -ne 0 ]; then
    echo -e "${RED}❌ Deployment failed${NC}"
    echo "Restoring from backup..."
    if [ -d "$BACKUP_DIR/.next" ]; then
        cp -r $BACKUP_DIR/.next .
    fi
    exit 1
fi

# Run post-deployment health check
echo -e "${YELLOW}🏥 Running health check...${NC}"
sleep 10 # Wait for deployment to be ready
HEALTH_CHECK=$(curl -s -o /dev/null -w "%{http_code}" https://$DOMAIN/api/health)
if [ "$HEALTH_CHECK" != "200" ]; then
    echo -e "${RED}❌ Health check failed (HTTP $HEALTH_CHECK)${NC}"
    echo "Deployment may have issues. Please check logs."
    exit 1
fi

# Update DNS if needed
echo -e "${YELLOW}🌐 Checking DNS configuration...${NC}"
DNS_CHECK=$(dig +short $DOMAIN)
if [ -z "$DNS_CHECK" ]; then
    echo -e "${YELLOW}⚠️  DNS not configured for $DOMAIN${NC}"
    echo "Please configure DNS to point to Vercel"
fi

# Run database migrations
echo -e "${YELLOW}🗄️ Running database migrations...${NC}"
npx prisma migrate deploy
if [ $? -ne 0 ]; then
    echo -e "${RED}❌ Database migration failed${NC}"
    exit 1
fi

# Seed production data if needed
echo -e "${YELLOW}🌱 Seeding production data...${NC}"
npx prisma db seed --preview-feature

# Clear caches
echo -e "${YELLOW}🧹 Clearing caches...${NC}"
curl -X POST "https://api.vercel.com/v1/webhooks/deploy/integration" \
    -H "Authorization: Bearer $VERCEL_TOKEN" \
    -H "Content-Type: application/json" \
    -d '{"deploymentId": "'$(vercel inspect --confirm)'"}'

# Setup monitoring
echo -e "${YELLOW}📊 Setting up monitoring...${NC}"
# This would integrate with your monitoring service
curl -X POST "https://api.monitoring-service.com/deploy" \
    -H "Authorization: Bearer $MONITORING_TOKEN" \
    -H "Content-Type: application/json" \
    -d '{"app": "'$APP_NAME'", "env": "'$ENVIRONMENT'", "url": "https://'$DOMAIN'"}'

# Send notification
echo -e "${YELLOW}📧 Sending deployment notification...${NC}"
curl -X POST "https://api.slack.com/webhooks/your-webhook" \
    -H "Content-Type: application/json" \
    -d '{"text": "✅ FIND Immo deployed successfully to production! 🚀\n🌐 https://'$DOMAIN'"}'

# Success message
echo -e "${GREEN}✅ Deployment completed successfully!${NC}"
echo "=================================================="
echo -e "${GREEN}🌐 Application URL: https://$DOMAIN${NC}"
echo -e "${GREEN}📊 Monitoring: https://monitoring.find-immo.ga${NC}"
echo -e "${GREEN}📚 Documentation: https://docs.find-immo.ga${NC}"
echo "=================================================="

# Performance test
echo -e "${YELLOW}⚡ Running performance test...${NC}"
npm run lighthouse:prod
if [ $? -eq 0 ]; then
    echo -e "${GREEN}✅ Performance test passed${NC}"
else
    echo -e "${YELLOW}⚠️  Performance test warnings detected${NC}"
fi

# Cleanup old backups
echo -e "${YELLOW}🧹 Cleaning up old backups...${NC}"
find backups/ -type d -mtime +7 -exec rm -rf {} + 2>/dev/null || true

echo -e "${GREEN}🎉 FIND Immo is now live in production!${NC}"
