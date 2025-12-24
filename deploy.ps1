# PowerShell deployment script for GitHub Pages

Write-Host "Starting deployment process..." -ForegroundColor Green

# Build the project
Write-Host "`nBuilding the project..." -ForegroundColor Yellow
npm run build

if ($LASTEXITCODE -ne 0) {
    Write-Host "Build failed!" -ForegroundColor Red
    exit 1
}

Write-Host "Build completed successfully!" -ForegroundColor Green

# Initialize git in build folder
Write-Host "`nInitializing git repository in build folder..." -ForegroundColor Yellow
Set-Location build
git init

# Add all files
Write-Host "Adding files..." -ForegroundColor Yellow
git add -A

# Commit
$commitMessage = "Deploy: $(Get-Date -Format 'yyyy-MM-dd HH:mm:ss')"
Write-Host "Committing files..." -ForegroundColor Yellow
git commit -m $commitMessage

# Set branch to gh-pages
Write-Host "Setting branch to gh-pages..." -ForegroundColor Yellow
git branch -M gh-pages

# Add remote (update with your actual repo)
Write-Host "Adding remote..." -ForegroundColor Yellow
git remote add origin https://github.com/jiteshwarn/perf-auditor.git

# Push to GitHub Pages
Write-Host "`nPushing to GitHub Pages..." -ForegroundColor Yellow
git push -u origin gh-pages --force

# Clean up
Write-Host "`nCleaning up..." -ForegroundColor Yellow
Set-Location ..

Write-Host "`n========================================" -ForegroundColor Green
Write-Host "Deployment completed successfully!" -ForegroundColor Green
Write-Host "Your app is live at:" -ForegroundColor Green
Write-Host "https://jiteshwarn.github.io/perf-auditor" -ForegroundColor Cyan
Write-Host "========================================`n" -ForegroundColor Green

