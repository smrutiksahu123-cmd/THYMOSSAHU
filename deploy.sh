#!/bin/bash

# Authenticate and set project
#gcloud auth login
gcloud config set project thymos-webapp

# Build React app
npm run build

# Build Docker image
docker build -t us-west1-docker.pkg.dev/thymos-webapp/thymos-repo/thymos-frontend:v8 .

# Push to Artifact Registry
docker push us-west1-docker.pkg.dev/thymos-webapp/thymos-repo/thymos-frontend:v8

# Deploy to Cloud Run
gcloud run deploy thymos-frontend \
  --image=us-west1-docker.pkg.dev/thymos-webapp/thymos-repo/thymos-frontend:v8 \
  --platform=managed \
  --region=us-west1 \
  --allow-unauthenticated
