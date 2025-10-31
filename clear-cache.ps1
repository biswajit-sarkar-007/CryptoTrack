# Clear Next.js cache and restart dev server
Write-Host "Stopping any running Node processes..." -ForegroundColor Yellow
Get-Process -Name node -ErrorAction SilentlyContinue | Stop-Process -Force

Write-Host "Clearing .next cache..." -ForegroundColor Yellow
if (Test-Path .next) {
    Remove-Item -Recurse -Force .next
    Write-Host ".next folder deleted successfully!" -ForegroundColor Green
} else {
    Write-Host ".next folder not found (already clean)" -ForegroundColor Cyan
}

Write-Host "`nCache cleared! Now run: npm run dev" -ForegroundColor Green
