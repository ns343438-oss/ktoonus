#!/bin/bash

# Configuration
# Replace with your bucket name or set as environment variable
BUCKET_NAME=${AWS_S3_BUCKET:-"your-unique-bucket-name"} 
REGION="ap-northeast-2" # Seoul

echo "🚧 Building project..."
npm run build

if [ $? -eq 0 ]; then
  echo "✅ Build successful!"
else
  echo "❌ Build failed. Aborting deployment."
  exit 1
fi

echo "🚀 Deploying to S3 bucket: $BUCKET_NAME in region: $REGION"

# Check if AWS CLI is installed
if ! command -v aws &> /dev/null; then
    echo "❌ AWS CLI could not be found. Please install it to proceed."
    exit 1
fi

# Sync files
aws s3 sync ./dist s3://$BUCKET_NAME --delete --region $REGION

if [ $? -eq 0 ]; then
  echo "🎉 Deployment successful!"
  echo "Verify at http://$BUCKET_NAME.s3-website.$REGION.amazonaws.com"
else
  echo "❌ Deployment failed."
  exit 1
fi
