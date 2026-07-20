# Angular + Node.js + AWS Lambda + Terraform Starter

This project is a starter template for a full-stack app with:
- Angular frontend for form input and validation
- Node.js backend for validation and Lambda invocation
- AWS Lambda function provisioned with Terraform

## Structure
- frontend/: Angular application
- backend/: Express API server
- terraform/: AWS infrastructure as code

## Quick start
1. Install Node.js and Terraform.
2. Start the backend:
   - cd backend
   - npm install
   - npm start
3. Start the frontend:
   - cd frontend
   - npm install
   - npm start
4. Deploy AWS infrastructure:
   - cd terraform
   - terraform init
   - terraform apply

## Notes
- The backend validates incoming data before calling AWS Lambda.
- Configure these environment variables for the backend:
  - AWS_REGION
  - LAMBDA_FUNCTION_NAME
