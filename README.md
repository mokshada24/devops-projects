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

## GitHub Actions CI/CD

This repository includes 3 workflows in `.github/workflows/`:

- `ci.yml`: Runs on push/PR to `main`
   - Builds Angular frontend
   - Runs `terraform fmt -check` and `terraform validate`
- `deploy-infra.yml`: Deploys Terraform to AWS on push to `main` when `terraform/**` or `lambda/**` changes (or manual run)
- `deploy-frontend.yml`: Builds Angular and deploys to GitHub Pages on push to `main` when `frontend/**` changes (or manual run)

### Required GitHub Secrets

Add these repository secrets in GitHub:

- `AWS_ACCESS_KEY_ID`
- `AWS_SECRET_ACCESS_KEY`

Path: `Repo -> Settings -> Secrets and variables -> Actions -> New repository secret`

### Enable GitHub Pages

1. Open `Repo -> Settings -> Pages`
2. Under Build and deployment, choose Source: `GitHub Actions`

After the first successful `deploy-frontend.yml` run, your site URL will be available in the workflow output.

### Important

`deploy-frontend.yml` currently uses:

- `--base-href /devops-projects/`

If your repository name changes, update this value to match your repo path.
