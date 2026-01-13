$ErrorActionPreference = "Stop"
try {
    $src = "C:\Users\user\.gemini\antigravity\brain\99a29b47-2e23-413a-9eaa-3b374a8f094d\sports_1768287819964.png"
    $dst = "c:\Users\user\OneDrive\Desktop\Movie Recommendation System\dreamshare-website\public\images\sports.png"

    Write-Host "Reading from $src"
    if (-not (Test-Path $src)) {
        Throw "Source file not found!"
    }
    $bytes = [System.IO.File]::ReadAllBytes($src)
    Write-Host "Read $($bytes.Length) bytes"

    Write-Host "Writing to $dst"
    [System.IO.File]::WriteAllBytes($dst, $bytes)
    Write-Host "SUCCESS: Wrote file."
}
catch {
    Write-Error "ERROR: $_"
}
