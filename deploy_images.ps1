$ErrorActionPreference = "Stop"
Write-Host "Starting deployment..."
$source = "C:\Users\user\.gemini\antigravity\brain\99a29b47-2e23-413a-9eaa-3b374a8f094d"
$dest = "c:\Users\user\OneDrive\Desktop\Movie Recommendation System\dreamshare-website\public\images"

Write-Host "Source: $source"
Write-Host "Dest: $dest"

if (!(Test-Path $source)) { Write-Error "Source path does not exist!" }
if (!(Test-Path $dest)) { Write-Error "Dest path does not exist!" }

Copy-Item "$source\sports_1768287819964.png" "$dest\sports.png" -Force -Verbose
Copy-Item "$source\wellness_1768287835682.png" "$dest\wellness.png" -Force -Verbose
Copy-Item "$source\extreme_1768287853283.png" "$dest\extreme.png" -Force -Verbose
Copy-Item "$source\games_1768287870649.png" "$dest\games.png" -Force -Verbose
Copy-Item "$source\culture_1768287911447.png" "$dest\culture.png" -Force -Verbose
Copy-Item "$source\relaxation_1768287930370.png" "$dest\relaxation.png" -Force -Verbose

Remove-Item "$dest\sports.jpg" -Force -ErrorAction SilentlyContinue
Remove-Item "$dest\wellness.jpg" -Force -ErrorAction SilentlyContinue
Remove-Item "$dest\extreme.jpg" -Force -ErrorAction SilentlyContinue
Remove-Item "$dest\games.jpg" -Force -ErrorAction SilentlyContinue
Remove-Item "$dest\culture.jpg" -Force -ErrorAction SilentlyContinue
Remove-Item "$dest\relaxation.jpg" -Force -ErrorAction SilentlyContinue

Write-Host "Listing destination:"
Get-ChildItem $dest
Write-Host "Deployment complete."
