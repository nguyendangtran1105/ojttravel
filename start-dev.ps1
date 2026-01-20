# Start Next.js dev server with proper cleanup
Write-Host "Starting Next.js dev server..." -ForegroundColor Cyan

# Step 1: Kill all node processes
Write-Host "`n[1/4] Stopping all Node.js processes..." -ForegroundColor Yellow
Get-Process -Name node -ErrorAction SilentlyContinue | ForEach-Object {
    try {
        Stop-Process -Id $_.Id -Force -ErrorAction Stop
        Write-Host "  Stopped process PID: $($_.Id)" -ForegroundColor Gray
    } catch {
        Write-Host "  Could not stop process PID: $($_.Id)" -ForegroundColor Red
    }
}
Start-Sleep -Seconds 2

# Step 2: Remove .next directory completely
Write-Host "`n[2/4] Removing .next directory..." -ForegroundColor Yellow
if (Test-Path ".next") {
    try {
        Remove-Item ".next" -Recurse -Force -ErrorAction Stop
        Write-Host "  .next directory removed" -ForegroundColor Green
    } catch {
        Write-Host "  Warning: Could not fully remove .next directory" -ForegroundColor Yellow
        # Try to remove just the lock file
        if (Test-Path ".next\dev\lock") {
            Remove-Item ".next\dev\lock" -Force -ErrorAction SilentlyContinue
            Write-Host "  Lock file removed" -ForegroundColor Green
        }
    }
} else {
    Write-Host "  No .next directory found" -ForegroundColor Gray
}

# Step 3: Verify no node processes are running
Write-Host "`n[3/4] Verifying cleanup..." -ForegroundColor Yellow
$remaining = Get-Process -Name node -ErrorAction SilentlyContinue
if ($remaining) {
    Write-Host "  Warning: $($remaining.Count) node process(es) still running" -ForegroundColor Yellow
    Write-Host "  You may need to manually close these processes" -ForegroundColor Yellow
} else {
    Write-Host "  All node processes stopped" -ForegroundColor Green
}

# Step 4: Start the dev server
Write-Host "`n[4/4] Starting Next.js dev server..." -ForegroundColor Yellow
Write-Host "`n" -ForegroundColor White
npm run dev


