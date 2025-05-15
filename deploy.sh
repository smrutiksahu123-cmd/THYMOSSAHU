#!/bin/bash

# Authenticate and set project uncomment below if logging in for the first time
#gcloud auth login
gcloud config set project thymos-webapp

# Build React app
npm run build

# Build Docker image
docker build -t us-west1-docker.pkg.dev/thymos-webapp/thymos-repo/thymos-frontend:v11 .

# Push to Artifact Registry
docker push us-west1-docker.pkg.dev/thymos-webapp/thymos-repo/thymos-frontend:v11

# Deploy to Cloud Run
gcloud run deploy thymos-frontend \
  --image=us-west1-docker.pkg.dev/thymos-webapp/thymos-repo/thymos-frontend:v11 \
  --platform=managed \
  --region=us-west1 \
  --allow-unauthenticated
