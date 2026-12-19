# AWS Secure Serverless Website with Terraform

![AWS](https://img.shields.io/badge/AWS-Cloud-FF9900)
![Terraform](https://img.shields.io/badge/Terraform-IaC-7B42BC)
![Next.js](https://img.shields.io/badge/Next.js-Application-black)
![PowerShell](https://img.shields.io/badge/PowerShell-Automation-5391FE)
![Security](https://img.shields.io/badge/Security-Validated-green)

## Project Overview

An end-to-end cloud engineering project demonstrating the
design, provisioning, security and automated deployment of
a serverless Next.js portfolio website on AWS.

The project integrates Infrastructure as Code, cloud security,
content delivery, remote state management and reusable
deployment automation.

## Live Website

https://d3epzxl324tt1t.cloudfront.net

## Project Objectives

- Provision AWS infrastructure using Terraform.
- Deploy a static Next.js production application.
- Implement secure private S3 storage.
- Deliver content globally through Amazon CloudFront.
- Implement authenticated origin access using OAC.
- Protect Terraform state using encryption and versioning.
- Implement native S3 state locking.
- Automate application deployment using PowerShell.
- Validate infrastructure and application security.
- Maintain reproducible technical documentation.

## Architecture

```mermaid
flowchart TD
    Visitor["Website Visitors"]
    Engineer["Cloud Engineer"]
    TF["Terraform"]
    PS["PowerShell Deployment"]
    App["Next.js Static Build"]

    subgraph AWS["AWS Cloud"]
        CF["Amazon CloudFront"]

        subgraph Region["us-east-2 - Ohio"]
            S3["Private S3 Website Bucket"]
            State["Private S3 State Bucket"]
            Lock["Native S3 Lock Object"]
            State --- Lock
        end

        CF -->|OAC - SigV4 Signed HTTPS| S3
    end

    Visitor -->|HTTPS| CF
    Engineer --> TF
    Engineer --> PS
    PS --> App
    App -->|AWS CLI Sync| S3
    PS -.->|Optional Invalidation| CF
    TF -->|Remote State| State
    TF -.->|Provision and Manage| S3
    TF -.->|Provision and Manage| CF

    classDef storage fill:#e4f4e7,stroke:#299447,color:#174b26
    classDef network fill:#eee5fa,stroke:#844fba,color:#482578
    classDef automation fill:#e5edf8,stroke:#426da9,color:#234574

    class S3,State,Lock storage
    class CF network
    class TF,PS,App automation
```

For detailed architecture documentation, see
[Architecture Documentation](docs/architecture/architecture.md).

## Technology Stack

| Technology | Purpose |
|---|---|
| Amazon S3 | Private object storage |
| Amazon CloudFront | Content delivery and caching |
| Origin Access Control | Authenticated origin access |
| Terraform | Infrastructure as Code |
| HCL | Infrastructure configuration |
| Next.js | Static website generation |
| TypeScript | Application development |
| Tailwind CSS | Responsive user interface |
| PowerShell | Deployment automation |
| AWS CLI | AWS operations and validation |
| Git and GitHub | Source code management |

## Repository Structure

```text
.
|-- application/
|   |-- public/
|   |-- src/
|   |-- package.json
|   |-- package-lock.json
|   |-- next.config.ts
|   `-- tsconfig.json
|-- bootstrap/
|   |-- main.tf
|   |-- variables.tf
|   |-- versions.tf
|   `-- outputs.tf
|-- docs/
|   |-- architecture/
|   |   `-- architecture.md
|   `-- security-validation.md
|-- scripts/
|   `-- deploy.ps1
|-- backend.tf
|-- backend.hcl.example
|-- cloudfront.tf
|-- main.tf
|-- outputs.tf
|-- policy.tf
|-- s3.tf
|-- variables.tf
|-- versions.tf
|-- .gitignore
|-- .terraform.lock.hcl
`-- README.md
```

## Infrastructure Components

### Terraform Bootstrap

The bootstrap configuration provisions a dedicated
S3 bucket for Terraform remote state management.

Security controls include:

- Server-side encryption using AES256.
- S3 bucket versioning.
- Block Public Access.
- BucketOwnerEnforced ownership.
- Explicit denial of insecure transport.
- Terraform prevent_destroy lifecycle protection.

### Website Infrastructure

The application infrastructure includes:

- Private S3 website bucket.
- CloudFront distribution.
- CloudFront Origin Access Control.
- Distribution-specific S3 bucket policy.
- HTTPS redirection.
- IPv6 support.
- Managed optimized cache policy.
- S3 encryption and versioning.

## Security Architecture

The website bucket is not publicly accessible.

CloudFront retrieves website objects through authenticated
SigV4 requests using Origin Access Control.

The bucket policy restricts CloudFront service access to
the designated distribution ARN.

Terraform state is stored separately from application
content and protected using encryption, versioning and
native S3 state locking.

Sensitive Terraform files and local backend configuration
are excluded from source control.

## Deployment Instructions

### Prerequisites

- Terraform 1.10 or later.
- AWS CLI.
- Node.js and npm.
- PowerShell.
- Git.
- Authorized AWS credentials.
- Appropriate AWS service permissions.

The project was tested with Terraform 1.17.3 and
HashiCorp AWS provider 6.75.0.

### 1. Bootstrap Terraform Remote State

```powershell
terraform -chdir=bootstrap init
terraform -chdir=bootstrap validate
terraform -chdir=bootstrap plan
terraform -chdir=bootstrap apply
```

Preserve the bootstrap state securely. It is required
to manage the bootstrap infrastructure.

### 2. Configure the Remote Backend

```powershell
Copy-Item backend.hcl.example backend.hcl

$StateBucket = terraform -chdir=bootstrap output -raw state_bucket_name

(Get-Content backend.hcl -Raw).Replace(
    "YOUR-TERRAFORM-STATE-BUCKET",
    $StateBucket
) | Set-Content -Encoding utf8 backend.hcl

terraform init -backend-config="backend.hcl"
```

### 3. Provision Website Infrastructure

```powershell
terraform fmt -check
terraform validate
terraform plan -out="website.tfplan"
terraform apply "website.tfplan"
```

Review the Terraform plan before applying changes.

### 4. Perform Deployment Dry Run

```powershell
.\scripts\deploy.ps1 -DryRun
```

The dry run builds the application and previews S3
synchronization without uploading website files.

### 5. Deploy the Website

```powershell
.\scripts\deploy.ps1
```

### 6. Deploy with Optional Cache Invalidation

```powershell
.\scripts\deploy.ps1 -InvalidateCache
```

The invalidation option is implemented but was not
independently tested during the initial validation.

### 7. Retrieve the Website URL

```powershell
terraform output -raw website_url
```

## Deployment Automation

The reusable PowerShell deployment script performs:

1. Prerequisite validation.
2. AWS authentication verification.
3. Terraform output retrieval.
4. Dependency installation.
5. Next.js production build.
6. Build artifact validation.
7. S3 synchronization.
8. Optional CloudFront cache invalidation.
9. HTTPS availability verification.

The deployment workflow does not automatically delete
previous S3 assets or modify Terraform infrastructure.

## Validation Results

| Validation | Observed Result |
|---|---|
| Terraform bootstrap resources | 6 provisioned |
| Website infrastructure resources | 8 provisioned |
| Total Terraform-managed resources | 14 |
| Production build | 38 files |
| Initial website storage | 822.6 KiB |
| HTTPS availability | HTTP 200 |
| HTTP-to-HTTPS redirection | HTTP 301 |
| Direct anonymous S3 object access | HTTP 403 |
| CloudFront cache hit | Verified |
| S3 encryption | AES256 |
| S3 public access | Blocked |
| Terraform remote state | Verified |
| Native S3 lock creation and release | Verified |
| Infrastructure drift | No changes detected |
| Automated deployment | Successful |

Following a subsequent deployment, three previous-build
manifest files were retained intentionally, resulting in
41 stored objects and approximately 823.0 KiB of storage.

## Security Validation Report

Detailed security controls, testing methodology,
observed results and assessment limitations are documented
in the [Security Validation Report](docs/security-validation.md).

## Cost Optimization

The architecture avoids dedicated EC2 instances, load
balancers, NAT gateways and DynamoDB state locking.

Cost-conscious design decisions include:

- Serverless static website hosting.
- CloudFront PriceClass_100.
- SSE-S3 encryption.
- Native S3 state locking.
- Optional cache invalidation.
- No continuously running compute instances.

AWS usage charges may still apply. Review current pricing,
account eligibility and billing before deployment.

## Limitations

- Development environment rather than a production SLA.
- No custom domain configured.
- No automated CI/CD pipeline implemented.
- No comprehensive penetration test performed.
- Optional cache invalidation remains untested.
- Concurrent Terraform lock contention remains untested.
- Latest-build delivery after cache invalidation was not verified.

## Future Enhancements

- GitHub Actions CI/CD.
- GitHub OIDC authentication with AWS.
- Automated Terraform security scanning.
- Automated secret detection.
- CloudFront security response headers.
- Custom domain and ACM certificate.
- Centralized logging and monitoring.
- S3 lifecycle management.
- AWS budget monitoring.

## Key Learning Outcomes

- Infrastructure as Code with Terraform and HCL.
- AWS serverless architecture design.
- Secure S3 and CloudFront integration.
- Least-privilege origin access.
- Terraform remote state and native locking.
- Next.js static application deployment.
- PowerShell automation.
- Infrastructure drift detection.
- Cloud security validation.
- Technical documentation and reproducibility.

## Author

**Julius Otega**

Cloud Engineering | Cloud Security | Cybersecurity |
Infrastructure as Code | DevSecOps

GitHub: https://github.com/jotega2000

## Acknowledgements

This project was developed as part of my practical cloud
engineering learning journey with Cloud Engineer Academy.


