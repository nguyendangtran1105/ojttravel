# Cleanup script for Next.js dev server
Write-Host "Cleaning up Next.js processes and lock files..." -ForegroundColor Yellow

# Kill all node processes
Write-Host "`nKilling all node processes..." -ForegroundColor Cyan
taskkill /F /IM node.exe 2>&1 | Out-Null
Start-Sleep -Seconds 2

# Remove lock files
Write-Host "Removing lock files..." -ForegroundColor Cyan
if (Test-Path ".next\dev\lock") {
    Remove-Item ".next\dev\lock" -Force -ErrorAction SilentlyContinue
    Write-Host "Lock file removed" -ForegroundColor Green
} else {
    Write-Host "No lock file found" -ForegroundColor Gray
}

# Remove entire dev directory if needed
if (Test-Path ".next\dev") {
    Remove-Item ".next\dev" -Recurse -Force -ErrorAction SilentlyContinue
    Write-Host "Dev directory cleaned" -ForegroundColor Green
}

# Check for remaining processes
$remaining = Get-Process -Name node -ErrorAction SilentlyContinue
if ($remaining) {
    Write-Host "`nWarning: $($remaining.Count) node process(es) still running" -ForegroundColor Yellow
    $remaining | ForEach-Object { Write-Host "  - PID: $($_.Id)" -ForegroundColor Gray }
} else {
    Write-Host "`nAll node processes stopped" -ForegroundColor Green
}

Write-Host "`nCleanup complete! You can now run 'npm run dev'" -ForegroundColor Green


