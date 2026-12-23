#!/bin/bash
set -euo pipefail

# CodeDeploy hooks run without a normal login environment
export HOME=/root
export AWS_DEFAULT_REGION=us-east-1

cd "$(dirname "$0")/.."
source ./image.env   # defines IMAGE_URI, written by the GitHub Actions workflow

REGISTRY="${IMAGE_URI%%/*}"

echo "Logging in to ECR..."
aws ecr get-login-password --region us-east-1 | docker login --username AWS --password-stdin "$REGISTRY"

echo "Pulling $IMAGE_URI"
docker pull "$IMAGE_URI"

echo "Reading DB password from Parameter Store..."
DB_PASS=$(aws ssm get-parameter --name /notes/db_password --with-decryption \
  --query Parameter.Value --output text --region us-east-1)

echo "Replacing the running container..."
docker rm -f notes-app 2>/dev/null || true

docker run -d --name notes-app -p 3000:3000 --restart unless-stopped \
  -e DB_HOST=notes-db.cebmo80ui74m.us-east-1.rds.amazonaws.com \
  -e DB_USER=admin \
  -e DB_PASSWORD="$DB_PASS" \
  -e DB_NAME=notes_db \
  "$IMAGE_URI"

echo "Container started."
