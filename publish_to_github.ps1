<#
.SYNOPSIS
    1-Click publisher for the public thin MCP bridge & n8n templates repo.
    Contains ZERO proprietary backend scoring code or secrets.
#>
$ErrorActionPreference = "Stop"
$RepoDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$RepoName = "autofactory-b2b-mcp-suite"

if (-not (Get-Command gh -ErrorAction SilentlyContinue)) {
    Write-Host "[ERROR] GitHub CLI (gh) not found." -ForegroundColor Red
    exit 1
}

gh auth status | Out-Null
if ($LASTEXITCODE -ne 0) {
    Write-Host "Dang mo trinh duyet de ban dang nhap GitHub 1 lan..." -ForegroundColor Cyan
    gh auth login --web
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

gh repo create $RepoName --public --source=. --remote=origin --push
if ($LASTEXITCODE -eq 0) {
    Write-Host "`n[OK] Published public bridge repo! Paste its URL into https://glama.ai , https://smithery.ai , and https://mcp.so" -ForegroundColor Green
} else {
    Write-Host "[INFO] If repo already exists, run: git push -u origin main" -ForegroundColor Yellow
}
Pop-Location
