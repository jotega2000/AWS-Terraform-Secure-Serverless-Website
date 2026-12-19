param(
    [switch]$InvalidateCache,
    [switch]$DryRun
)

$ErrorActionPreference = "Stop"

$ProjectRoot = Split-Path -Parent $PSScriptRoot
$AppDirectory = Join-Path $ProjectRoot "application"
$BuildDirectory = Join-Path $AppDirectory "out"

function Invoke-CheckedCommand {
    param(
        [string]$Command,
        [string[]]$Arguments
    )

    & $Command @Arguments

    if ($LASTEXITCODE -ne 0) {
        throw "$Command failed with exit code $LASTEXITCODE"
    }
}

Push-Location $ProjectRoot

try {
    Write-Host "`n=== Website Deployment ===" -ForegroundColor Cyan

    Write-Host "`n[1/9] Checking prerequisites..." -ForegroundColor Cyan

    foreach ($Tool in @("aws", "terraform", "node", "npm.cmd")) {
        if (-not (Get-Command $Tool -ErrorAction SilentlyContinue)) {
            throw "Required tool not found: $Tool"
        }
    }

    Write-Host "[2/9] Verifying AWS authentication..." -ForegroundColor Cyan

    Invoke-CheckedCommand -Command "aws" -Arguments @(
        "sts", "get-caller-identity",
        "--query", "Account != null",
        "--output", "text",
        "--no-cli-pager"
    )

    Write-Host "[3/9] Retrieving Terraform outputs..." -ForegroundColor Cyan

    $WebsiteBucket = Invoke-CheckedCommand -Command "terraform" -Arguments @(
        "output", "-raw", "website_bucket_name"
    )

    $DistributionId = Invoke-CheckedCommand -Command "terraform" -Arguments @(
        "output", "-raw", "cloudfront_distribution_id"
    )

    $WebsiteUrl = Invoke-CheckedCommand -Command "terraform" -Arguments @(
        "output", "-raw", "website_url"
    )

    Push-Location $AppDirectory

    try {
        Write-Host "[4/9] Installing dependencies..." -ForegroundColor Cyan

        Invoke-CheckedCommand -Command "npm.cmd" -Arguments @("ci")

        Write-Host "[5/9] Building Next.js application..." -ForegroundColor Cyan

        Invoke-CheckedCommand -Command "npm.cmd" -Arguments @("run", "build")
    }
    finally {
        Pop-Location
    }

    Write-Host "[6/9] Validating build artifacts..." -ForegroundColor Cyan

    if (-not (Test-Path (Join-Path $BuildDirectory "index.html"))) {
        throw "Build validation failed: index.html not found."
    }

    $FileCount = (
        Get-ChildItem $BuildDirectory -Recurse -File |
        Measure-Object
    ).Count

    Write-Host "Build validated: $FileCount files."

    Write-Host "[7/9] Synchronizing website to S3..." -ForegroundColor Cyan

    $SyncArguments = @(
        "s3", "sync",
        $BuildDirectory,
        "s3://$WebsiteBucket/",
        "--no-cli-pager"
    )

    if ($DryRun) {
        $SyncArguments += "--dryrun"
    }

    Invoke-CheckedCommand -Command "aws" -Arguments $SyncArguments

    if ($DryRun) {
        Write-Host "`nDry run completed. No website files uploaded." -ForegroundColor Green
        return
    }

    Write-Host "[8/9] Checking cache invalidation..." -ForegroundColor Cyan

    if ($InvalidateCache) {
        $InvalidationId = Invoke-CheckedCommand -Command "aws" -Arguments @(
            "cloudfront", "create-invalidation",
            "--distribution-id", $DistributionId,
            "--paths", "/*",
            "--query", "Invalidation.Id",
            "--output", "text",
            "--no-cli-pager"
        )

        Invoke-CheckedCommand -Command "aws" -Arguments @(
            "cloudfront", "wait", "invalidation-completed",
            "--distribution-id", $DistributionId,
            "--id", $InvalidationId
        )
    }
    else {
        Write-Host "Cache invalidation skipped."
    }

    Write-Host "[9/9] Verifying HTTPS availability..." -ForegroundColor Cyan

    $Response = Invoke-WebRequest -Uri $WebsiteUrl -UseBasicParsing -TimeoutSec 30

    if ($Response.StatusCode -ne 200) {
        throw "Website verification failed."
    }

    Write-Host "`n=== Deployment Successful ===" -ForegroundColor Green
    Write-Host "Website: $WebsiteUrl"
    Write-Host "Build files: $FileCount"
    Write-Host "HTTP status: $($Response.StatusCode)"
}
finally {
    Pop-Location
}
