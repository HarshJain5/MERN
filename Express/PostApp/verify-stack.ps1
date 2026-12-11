$ErrorActionPreference = 'Stop'
$root = 'D:\Learning\Qspider\JSP_MERN\Express\PostApp'
function Wait-Url($url, $tries) {
  for ($i = 0; $i -lt $tries; $i++) {
    try { return Invoke-WebRequest -Uri $url -TimeoutSec 3 -UseBasicParsing }
    catch { Start-Sleep -Milliseconds 500 }
  }
  throw "timed out waiting for $url"
}
$blog = Join-Path $root 'backend-verify.log'
$bloge = Join-Path $root 'backend-verify.err.log'
$flog = Join-Path $root 'frontend-verify.log'
$floge = Join-Path $root 'frontend-verify.err.log'
$backend = Start-Process node -ArgumentList 'Server.js' -WorkingDirectory (Join-Path $root 'Backend') -PassThru -WindowStyle Hidden -RedirectStandardOutput $blog -RedirectStandardError $bloge
$fe = $null
try {
  $r = Wait-Url 'http://127.0.0.1:8000/' 40
  Write-Output ("backend root: {0} {1}" -f $r.StatusCode, $r.Content)
  $fe = Start-Process node -ArgumentList '.\node_modules\vite\bin\vite.js --port 5173 --strictPort' -WorkingDirectory (Join-Path $root 'Frontend') -PassThru -WindowStyle Hidden -RedirectStandardOutput $flog -RedirectStandardError $floge
  $f = Wait-Url 'http://localhost:5173/' 90
  if ($f.Content -notmatch 'PostApp' -or $f.Content -notmatch 'id="root"') { throw 'frontend HTML missing markers' }
  Write-Output ("frontend /: {0}, markers OK" -f $f.StatusCode)
  $stamp = [DateTimeOffset]::UtcNow.ToUnixTimeSeconds()
  $user = "verify$stamp"
  $reg = Invoke-RestMethod -Uri 'http://127.0.0.1:8000/userapi/register' -Method Post -ContentType 'application/json' -Body (@{username = $user; password = 'test1234'; role = 'user'} | ConvertTo-Json)
  Write-Output ("register: {0}" -f $reg.message)
  $login = Invoke-RestMethod -Uri 'http://127.0.0.1:8000/userapi/login' -Method Post -ContentType 'application/json' -Body (@{username = $user; password = 'test1234'} | ConvertTo-Json)
  Write-Output ("login: {0}, user={1}, role={2}, token_len={3}" -f $login.message, $login.data.username, $login.data.role, $login.token.Length)
  $headers = @{ Authorization = ("Bearer " + $login.token) }
  $png = [Convert]::FromBase64String('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==')
  $imgPath = Join-Path $root ("verify-$stamp.png")
  [IO.File]::WriteAllBytes($imgPath, $png)
  $createRaw = curl.exe -s -X POST 'http://127.0.0.1:8000/postapi/createPost' -F "name=Verify Post $stamp" -F 'desc=First line of the verify story.' -F "author=$user" -F "post=@$imgPath;type=image/png"
  Write-Output ("create: $createRaw")
  if (-not ($createRaw | ConvertFrom-Json).success) { throw "create failed: $createRaw" }
  $plist = Invoke-RestMethod -Uri 'http://localhost:5173/postapi/post' -Headers $headers -TimeoutSec 10
  Write-Output ("proxy list via :5173: count={0}" -f $plist.count)
  $mine = @($plist.data | Where-Object { $_.author -eq $user })[0]
  if (-not $mine) { throw 'created post missing from proxy list' }
  $single = Invoke-RestMethod -Uri ("http://127.0.0.1:8000/postapi/post/{0}" -f $mine._id)
  Write-Output ("single: {0} by {1}" -f $single.data.name, $single.data.author)
  $imgRoute = '/public/' + [IO.Path]::GetFileName($mine.post)
  $img = Invoke-WebRequest -Uri ("http://127.0.0.1:8000{0}" -f $imgRoute) -UseBasicParsing -TimeoutSec 5
  Write-Output ("static image {0}: {1} bytes={2}" -f $imgRoute, $img.StatusCode, $img.RawContentLength)
  $updRaw = curl.exe -s -X PUT ("http://127.0.0.1:8000/postapi/post/{0}" -f $mine._id) -F 'desc=Updated description'
  Write-Output ("update: $updRaw")
  $del = Invoke-RestMethod -Uri ("http://127.0.0.1:8000/postapi/post/{0}" -f $mine._id) -Method Delete
  Write-Output ("delete: {0}" -f $del.message)
  Remove-Item -Force $imgPath -ErrorAction SilentlyContinue
  Remove-Item -Force (Join-Path $root ("Backend\public\" + [IO.Path]::GetFileName($mine.post))) -ErrorAction SilentlyContinue
  try {
    & 'C:\Users\HP\Downloads\mongosh-2.13.0-win32-x64\mongosh-2.13.0-win32-x64\bin\mongosh.exe' --quiet 'mongodb://localhost:27017/PostApp' --eval ("db.users.deleteOne({username:'{0}'})" -f $user) | Out-Null
    Write-Output 'cleanup: test user removed'
  } catch { Write-Output 'cleanup: mongosh step skipped' }
  Write-Output 'VERIFY OK'
} finally {
  if ($fe) { Stop-Process -Id $fe.Id -Force -ErrorAction SilentlyContinue }
  Stop-Process -Id $backend.Id -Force -ErrorAction SilentlyContinue
  Remove-Item -Force $blog, $bloge, $flog, $floge -ErrorAction SilentlyContinue
}
