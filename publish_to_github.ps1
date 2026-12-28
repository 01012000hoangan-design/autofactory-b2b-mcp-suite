<#
.SYNOPSIS
    1-Click publisher for the public thin MCP bridge & n8n templates repo.
    Contains ZERO proprietary backend scoring code or secrets.
#>
$ErrorActionPreference = "Stop"
$RepoDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$RepoName = "autofactory-b2b-mcp-suite"

$GhExe = (Get-Command gh -ErrorAction SilentlyContinue | Select-Object -ExpandProperty Source -ErrorAction SilentlyContinue)
if (-not $GhExe) {
    $Fallback = "C:\Program Files\GitHub CLI\gh.exe"
    if (Test-Path $Fallback) {
        $GhExe = $Fallback
    } else {
        Write-Host "[ERROR] GitHub CLI (gh) not found." -ForegroundColor Red
        exit 1
    }
}

& $GhExe auth status | Out-Null
if ($LASTEXITCODE -ne 0) {
    Write-Host "Dang mo trinh duyet de ban dang nhap GitHub 1 lan..." -ForegroundColor Cyan
    & $GhExe auth login --hostname github.com --git-protocol https --web
    if ($LASTEXITCODE -ne 0) {
        Write-Host "[ERROR] GitHub login cancelled or failed." -ForegroundColor Red
        exit 1
    }
}

Push-Location $RepoDir
if (-not (Test-Path ".git")) {
    git init
    git branch -M main
    git add -A
    git commit -m "feat: initial public MCP bridge, glama/smithery metadata & n8n templates"
}

$HasOrigin = (git remote) -contains "origin"
if (-not $HasOrigin) {
    & $GhExe repo create $RepoName --public --source=. --remote=origin --push
} else {
    git push -u origin main
}

if ($LASTEXITCODE -eq 0) {
    $FullRepo = (& $GhExe repo view --json nameWithOwner -q ".nameWithOwner").Trim()
    if ($FullRepo) {
        & $GhExe repo edit $FullRepo --description "Zero-AI B2B Compliance, Cybersecurity, Global Tenders & Vietnam Financial MCP Servers, OpenAPI 3.1 Specs, Google Sheets Formulas, GitHub Actions & 12 n8n Workflows" --homepage "https://af-b2b-funding-tenders-geo.pages.dev" --add-topic "mcp,mcp-server,model-context-protocol,n8n,n8n-workflow,apify,apify-actor,b2b-leads,cybersecurity,cisa-kev,openapi,google-sheets"
        Write-Host "`n[OK] LIVE PUBLIC REPO: https://github.com/$FullRepo" -ForegroundColor Green
    } else {
        Write-Host "`n[OK] Published public bridge repo! Paste its URL into https://glama.ai , https://smithery.ai , and https://mcp.so" -ForegroundColor Green
    }
} else {
    Write-Host "[INFO] If repo already exists, run: git push -u origin main" -ForegroundColor Yellow
}
Pop-Location
