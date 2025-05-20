#!/bin/bash

# Set GCP project
gcloud config set project thymos-webapp

# Build Docker image from current directory context
docker build -t us-west1-docker.pkg.dev/thymos-webapp/thymos-repo/thymos-backend:v1 . -f Dockerfile

# Push to Artifact Registry
docker push us-west1-docker.pkg.dev/thymos-webapp/thymos-repo/thymos-backend:v1

# Deploy to Cloud Run with environment variables
gcloud run deploy thymos-backend \
  --image=us-west1-docker.pkg.dev/thymos-webapp/thymos-repo/thymos-backend:v1 \
  --platform=managed \
  --region=us-west1 \
  --allow-unauthenticated \
  --set-env-vars "GCS_BUCKET_NAME=thymos-assets"
