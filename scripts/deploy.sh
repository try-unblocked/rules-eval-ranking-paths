#!/bin/bash
# Usage: ./scripts/deploy.sh <environment>
# Deploys the application to the specified environment (staging|production)

set -e

ENV=${1:-staging}
echo "Deploying to $ENV..."
