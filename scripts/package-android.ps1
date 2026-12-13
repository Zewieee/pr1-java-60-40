$ErrorActionPreference = 'Stop'

$appRoot = Split-Path -Parent $PSScriptRoot
$outRoot = Split-Path -Parent $appRoot
$apkDir  = Join-Path $appRoot 'android-apk'
$build   = Join-Path $apkDir 'build'
$assets  = Join-Path $apkDir 'assets'

$sdk        = "$env:LOCALAPPDATA\Android\Sdk"
$buildTools = Join-Path $sdk 'build-tools\35.0.0'
$androidJar = Join-Path $sdk 'platforms\android-35\android.jar'
$jdkBin     = Split-Path -Parent (Get-Command javac).Source

$aapt2     = Join-Path $buildTools 'aapt2.exe'
$d8        = Join-Path $buildTools 'd8.bat'
$zipalign  = Join-Path $buildTools 'zipalign.exe'
$apksigner = Join-Path $buildTools 'apksigner.bat'
$keytool   = Join-Path $jdkBin 'keytool.exe'
$javac     = Join-Path $jdkBin 'javac.exe'

Set-Location $appRoot

Write-Host '[1/6] Building web PWA + offline single-file HTML...'
npm run build
node scripts/build-offline.mjs

# Clean build dir & stage web asset
if (Test-Path $build) { Remove-Item -Recurse -Force $build }
New-Item -ItemType Directory -Force -Path $build, "$build\gen", "$build\classes", "$build\dex", $assets | Out-Null
Copy-Item (Join-Path $outRoot 'PR1-OnThi-60-40.html') (Join-Path $assets 'index.html') -Force

Write-Host '[2/6] Compiling & linking Android resources (aapt2)...'
& $aapt2 compile --dir (Join-Path $apkDir 'res') -o (Join-Path $build 'res.zip')
& $aapt2 link `
  -I $androidJar `
  --manifest (Join-Path $apkDir 'AndroidManifest.xml') `
  -A $assets `
  -R (Join-Path $build 'res.zip') `
  --java (Join-Path $build 'gen') `
  --auto-add-overlay `
  -o (Join-Path $build 'unsigned.apk')

Write-Host '[3/6] Compiling Java sources (javac -> d8)...'
$javaFiles = @(
  Get-ChildItem -Recurse (Join-Path $apkDir 'src') -Filter '*.java' | Select-Object -ExpandProperty FullName
  Get-ChildItem -Recurse (Join-Path $build 'gen') -Filter '*.java' | Select-Object -ExpandProperty FullName
)
& $javac -source 11 -target 11 -encoding UTF-8 -classpath $androidJar -d (Join-Path $build 'classes') @javaFiles

$classFiles = Get-ChildItem -Recurse (Join-Path $build 'classes') -Filter '*.class' | Select-Object -ExpandProperty FullName
& $d8 --lib $androidJar --min-api 24 --output (Join-Path $build 'dex') @classFiles

Write-Host '[4/6] Packing classes.dex into APK & zipaligning...'
python -c "
import zipfile, sys
apk, dex = sys.argv[1], sys.argv[2]
with zipfile.ZipFile(apk, 'a', compression=zipfile.ZIP_DEFLATED) as zf:
    zf.write(dex, 'classes.dex')
" (Join-Path $build 'unsigned.apk') (Join-Path $build 'dex\classes.dex')

& $zipalign -f -p 4 (Join-Path $build 'unsigned.apk') (Join-Path $build 'aligned.apk')

Write-Host '[5/6] Signing & verifying APK (apksigner)...'
$keystore = Join-Path $apkDir 'pr1-release.keystore'
if (-not (Test-Path $keystore)) {
  & $keytool -genkeypair -v `
    -keystore $keystore `
    -storepass pr1hanu2026 `
    -keypass pr1hanu2026 `
    -alias pr1key `
    -keyalg RSA -keysize 2048 -validity 3650 `
    -dname "CN=PR1 Study, OU=FIT, O=HANU, L=Hanoi, C=VN"
}

$finalApk = Join-Path $outRoot 'PR1-OnThi-60-40.apk'
& $apksigner sign `
  --ks $keystore `
  --ks-pass pass:pr1hanu2026 `
  --key-pass pass:pr1hanu2026 `
  --ks-key-alias pr1key `
  --out $finalApk `
  (Join-Path $build 'aligned.apk')

& $apksigner verify --verbose $finalApk

Write-Host '[6/6] Packaging PWA web zip...'
$pwaZip = Join-Path $outRoot 'PR1-OnThi-PWA.zip'
if (Test-Path $pwaZip) { Remove-Item -Force $pwaZip }
Compress-Archive -Path (Join-Path $appRoot 'dist\*') -DestinationPath $pwaZip -Force

Write-Host "DONE_APK: $finalApk ($([math]::Round((Get-Item $finalApk).Length / 1KB, 1)) KB)"
Write-Host "DONE_ZIP: $pwaZip ($([math]::Round((Get-Item $pwaZip).Length / 1KB, 1)) KB)"
