# AWS Cloud Security Validation Report

## 1. Executive Summary

This project demonstrates the implementation and validation
of a secure serverless website hosted on Amazon Web Services.

The infrastructure was provisioned using Terraform, with
security controls integrated throughout infrastructure
provisioning, application deployment and source code management.

## 2. Assessment Scope

- Amazon S3 website storage.
- Amazon CloudFront content delivery.
- CloudFront Origin Access Control.
- S3 bucket access policies.
- Terraform remote state infrastructure.
- Native S3 state locking.
- PowerShell deployment automation.
- Git repository security.

## 3. Testing Methodology

Security validation was performed using:

- AWS Command Line Interface.
- Terraform CLI.
- PowerShell.
- HTTP response header inspection.
- Git exclusion rule verification.
- Regular expression-based sensitive information scanning.
- Manual browser verification.

## 4. Storage Security

| Control | Observed Result | Status |
|---|---|---|
| Block Public Access | All four settings enabled | PASS |
| Encryption at rest | AES256 | PASS |
| Bucket versioning | Enabled | PASS |
| Object ownership | BucketOwnerEnforced | PASS |
| Direct anonymous object access | HTTP 403 Forbidden | PASS |
| Insecure transport policy | Explicit Deny configured | PASS |

The website bucket remains private. Public website delivery
is provided through CloudFront rather than direct public
access to Amazon S3.

## 5. CloudFront Security

| Control | Observed Result | Status |
|---|---|---|
| Distribution deployment | Deployed and enabled | PASS |
| Origin Access Control | Configured | PASS |
| Origin signing protocol | SigV4 | PASS |
| Origin signing behavior | Always | PASS |
| Viewer protocol policy | Redirect to HTTPS | PASS |
| Allowed HTTP methods | GET and HEAD | PASS |
| HTTPS availability | HTTP 200 OK | PASS |
| HTTP redirection | HTTP 301 | PASS |
| Edge caching | Hit from CloudFront | PASS |

The S3 bucket policy restricts CloudFront service access
to the designated distribution ARN and permits object
retrieval through the s3:GetObject action.

## 6. Terraform State Security

A dedicated S3 bucket was provisioned for Terraform
remote state management.

| Control | Observed Result | Status |
|---|---|---|
| Remote state storage | Verified in S3 | PASS |
| State encryption | AES256 | PASS |
| State versioning | Enabled | PASS |
| State public access | Blocked | PASS |
| Native S3 locking | Enabled | PASS |
| Lock creation and release | Verified through object versions | PASS |
| State bucket prevent_destroy | Configured | PASS |
| Infrastructure drift | No changes detected | PASS |

The Terraform prevent_destroy lifecycle rule provides
protection against accidental destruction through Terraform.
It does not prevent deletion through other authorized AWS tools.

## 7. Secure Source Code Management

The following sensitive or generated files are excluded
from Git version control:

- Terraform state files.
- Terraform execution plans.
- Local backend configuration.
- Terraform initialization directories.
- Sensitive variable files.
- Environment files.
- Private keys.
- Node.js dependencies.
- Generated Next.js build artifacts.

Terraform provider dependency lock files are retained
to support reproducible infrastructure initialization.

A preliminary pattern-based scan detected no matching
sensitive information in the reviewed publishable files.

A final repository security review is required before
public publication.

## 8. Deployment Automation Validation

| Test | Observed Result | Status |
|---|---|---|
| PowerShell syntax validation | Successful | PASS |
| AWS authentication check | Successful | PASS |
| Terraform output retrieval | Successful | PASS |
| Next.js production build | Successful | PASS |
| Deployment dry run | No files uploaded | PASS |
| Automated S3 synchronization | Successful | PASS |
| Production build artifacts | 38 files | PASS |
| HTTPS verification | HTTP 200 | PASS |
| Post-deployment Terraform plan | No changes | PASS |

The deployment script supports optional CloudFront cache
invalidation and intentionally avoids automatic deletion
of previous deployment assets.

## 9. Security Testing Commands

### HTTPS availability

    curl.exe -I $WebsiteUrl

Expected result: HTTP 200 OK.

### HTTP-to-HTTPS redirection

    curl.exe -I $HttpUrl

Expected result: HTTP 301.

### Direct S3 access restriction

    curl.exe -I "https://$S3Domain/index.html"

Expected result: HTTP 403 Forbidden.

### Infrastructure drift detection

    terraform plan

Expected result: No changes.

### S3 public access configuration

    aws s3api get-public-access-block --bucket $WebsiteBucket

Expected result: All four public access block settings
are enabled.

### S3 encryption configuration

    aws s3api get-bucket-encryption --bucket $WebsiteBucket

Expected result: AES256 server-side encryption.

## 10. Architecture Security Decisions

- Private S3 origin instead of public bucket hosting.
- CloudFront Origin Access Control instead of anonymous
  S3 object access.
- Separate application and Terraform state storage.
- Native S3 locking instead of DynamoDB-based locking.
- Encryption and versioning for both S3 buckets.
- Portable backend configuration.
- Explicit denial of insecure S3 transport.
- Non-destructive application deployment workflow.

## 11. Assessment Limitations

This assessment represents a development environment
security validation, not a comprehensive penetration test
or formal compliance certification.

The following were not independently tested:

- Concurrent Terraform lock contention.
- State recovery from previous object versions.
- Optional CloudFront cache invalidation.
- Actual rejection of insecure S3 transport requests.
- Comprehensive automated vulnerability scanning.
- Comprehensive IAM privilege assessment.
- Production disaster recovery procedures.
- Latest-build delivery after cache invalidation.

The preliminary sensitive information scan does not
guarantee the absence of all secrets.

## 12. Future Security Enhancements

- Automated CI/CD using GitHub Actions.
- AWS authentication through GitHub OIDC.
- Infrastructure security scanning with Checkov or Trivy.
- Automated repository secret scanning.
- CloudFront security response headers.
- Centralized security logging and monitoring.
- AWS WAF integration where justified.
- Automated security testing.
- S3 lifecycle management for obsolete deployment assets.
- AWS budget and cost monitoring.

These enhancements are proposed future improvements
and are not represented as currently implemented controls.

## 13. Conclusion

The project demonstrates practical cloud security engineering
through private storage, authenticated origin access,
encrypted infrastructure state, HTTPS enforcement,
infrastructure drift detection and secure deployment practices.

The implemented controls were validated through configuration
inspection and functional testing within the defined scope.

