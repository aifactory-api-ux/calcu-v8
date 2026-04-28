#!/bin/bash
set -e

echo "Checking Docker availability..."
if ! command -v docker &> /dev/null; then
    echo "Docker is not installed. Please install Docker first."
    exit 1
fi

if ! command -v docker-compose &> /dev/null; then
    echo "docker-compose is not installed. Please install docker-compose first."
    exit 1
fi

echo "Building and starting containers..."
docker-compose up -d --build

echo "Waiting for services to be healthy..."
sleep 5

MAX_RETRIES=30
RETRY_COUNT=0

while [ $RETRY_COUNT -lt $MAX_RETRIES ]; do
    if curl -sf http://localhost/health > /dev/null 2>&1; then
        echo ""
        echo "========================================"
        echo "App ready at http://localhost"
        echo "========================================"
        exit 0
    fi
    RETRY_COUNT=$((RETRY_COUNT + 1))
    echo "Waiting for health check... ($RETRY_COUNT/$MAX_RETRIES)"
    sleep 2
done

echo "Health check failed after $MAX_RETRIES retries."
docker-compose logs
exit 1