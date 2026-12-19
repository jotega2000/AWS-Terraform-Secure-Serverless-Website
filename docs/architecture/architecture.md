# AWS Secure Serverless Website Architecture

## Project Overview

A secure, serverless Next.js portfolio website provisioned using
Terraform and deployed through automated PowerShell workflows.

## Architecture Diagram

```mermaid
flowchart TD
    User["Website Visitors"]

    subgraph Local["Local Engineering Environment"]
        Engineer["Cloud Engineer"]
        TF["Terraform - Infrastructure as Code"]
        PS["PowerShell - deploy.ps1"]
        Next["Next.js - Static Production Build"]

        Engineer --> TF
        Engineer --> PS
        PS --> Next
    end

    subgraph AWS["AWS Cloud"]
        CF["Amazon CloudFront - Global CDN"]
        OAC["Origin Access Control - SigV4"]

        subgraph Region["AWS Region - us-east-2"]
            S3["Private S3 Website Bucket"]
            State["Private S3 Remote State Bucket"]
            Lock["Native S3 State Lock - .tflock"]

            State --- Lock
        end

        CF -->|Signed Origin Requests| OAC
        OAC --> S3
    end

    User -->|HTTPS| CF
    Next -->|AWS CLI S3 Sync| S3
    PS -.->|Optional Cache Invalidation| CF
    TF -->|Remote State Management| State
    TF -.->|Provision and Manage| CF
    TF -.->|Provision and Manage| S3

    classDef storage fill:#e4f4e7,stroke:#299447,color:#174b26
    classDef network fill:#eee5fa,stroke:#844fba,color:#482578
    classDef automation fill:#e5edf8,stroke:#426da9,color:#234574

    class S3,State,Lock storage
    class CF,OAC network
    class TF,PS,Next automation
```

## Architecture Components

| Component | Responsibility |
|---|---|
| Next.js | Static portfolio website generation |
| Amazon S3 | Private website object storage |
| Amazon CloudFront | HTTPS delivery and edge caching |
| Origin Access Control | Authenticated CloudFront origin requests |
| Terraform | Infrastructure provisioning and management |
| S3 Remote Backend | Persistent Terraform state storage |
| Native S3 Locking | Concurrent state operation protection |
| PowerShell | Automated application build and deployment |
| GitHub | Source code version control and documentation |

## Security Architecture

- S3 Block Public Access enabled.
- AES256 server-side encryption enabled.
- S3 bucket versioning enabled.
- BucketOwnerEnforced object ownership.
- CloudFront Origin Access Control using SigV4.
- CloudFront-specific S3 bucket access policy.
- HTTP-to-HTTPS viewer redirection.
- Explicit denial of insecure S3 transport.
- Native Terraform S3 state locking.
- Private backend configuration excluded from Git.
- Terraform state and execution plans excluded from Git.

## Application Delivery Flow

1. A visitor requests the website through HTTPS.
2. CloudFront checks its edge cache.
3. On a cache miss, CloudFront signs the origin request.
4. The private S3 bucket authorizes the CloudFront request.
5. CloudFront delivers the requested static content.

## Deployment Flow

1. PowerShell validates prerequisites and AWS authentication.
2. Terraform outputs identify the deployment destinations.
3. npm installs dependencies and builds the Next.js application.
4. Production artifacts are validated.
5. AWS CLI synchronizes the artifacts to private S3 storage.
6. CloudFront cache invalidation is performed when requested.
7. HTTPS availability is verified.

## Architecture Design Decisions

- Serverless static hosting instead of EC2 instances.
- Private S3 REST origin instead of public S3 website hosting.
- Native S3 state locking instead of DynamoDB-based locking.
- Separate website and Terraform state buckets.
- Optional cache invalidation to avoid unnecessary requests.
- No automatic deletion of previous deployment assets.
- Portable Terraform backend configuration.

## Deployment Region

- Regional AWS resources: us-east-2 (Ohio).
- Content delivery: Amazon CloudFront edge network.
- Environment: Development.

## Architecture Validation

- HTTPS website response: HTTP 200.
- HTTP-to-HTTPS redirection: HTTP 301.
- Unauthenticated direct S3 object access: HTTP 403.
- CloudFront cache hit: Verified.
- Terraform infrastructure drift: No changes detected.
- Automated PowerShell deployment: Successful.
- Native S3 state locking: Verified.
- Latest production build: 38 files.

The architecture diagram represents logical relationships.
Origin Access Control is a CloudFront configuration, not a
separate network appliance. The state lock is an S3 object,
not a separate AWS service.


