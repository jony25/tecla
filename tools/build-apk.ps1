<#
.SYNOPSIS
  Construye Tecla.apk (firmado con la clave de depuracion, listo para instalar en el movil).
.EXAMPLE
  powershell -ExecutionPolicy Bypass -File tools\build-apk.ps1
  powershell -ExecutionPolicy Bypass -File tools\build-apk.ps1 -SkipWeb   # reutiliza dist\
#>
param(
    [switch]$SkipWeb,
    [string]$Sdk = "$env:USERPROFILE\android-sdk",
    [string]$Jdk = "$env:USERPROFILE\android-jdk"
)

# Native tools write progress to stderr; failures are detected through exit codes in Invoke-Step.
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$apk = Join-Path $root 'Tecla.apk'

function Invoke-Step([string]$Title, [scriptblock]$Command) {
    Write-Host "`n== $Title" -ForegroundColor Cyan
    $ErrorActionPreference = 'Continue'
    & $Command
    if ($LASTEXITCODE -ne 0) { throw "$Title ha fallado (codigo $LASTEXITCODE)." }
}

if (-not (Test-Path "$Jdk\bin\javac.exe")) { throw "Falta el JDK 21 en $Jdk" }
if (-not (Test-Path "$Sdk\platforms")) { throw "Falta el SDK de Android en $Sdk" }

# Only for this process and its children: the user's own JAVA_HOME and PATH stay as they are.
$saved = @{}
foreach ($name in 'JAVA_HOME', 'ANDROID_HOME', 'ANDROID_SDK_ROOT', 'JAVA_TOOL_OPTIONS') {
    $saved[$name] = [Environment]::GetEnvironmentVariable($name, 'Process')
}
$drive = $null
$gradleRan = $false
$pushed = $false

try {
    $env:JAVA_HOME = $Jdk
    $env:ANDROID_HOME = $Sdk
    $env:ANDROID_SDK_ROOT = $null
    $env:JAVA_TOOL_OPTIONS = $null
    Push-Location $root
    $pushed = $true

    if (-not $SkipWeb) { Invoke-Step 'Web' { npm.cmd run build } }
    if (-not (Test-Path "$root\dist\index.html")) { throw 'No existe dist\index.html: ejecuta sin -SkipWeb.' }
    Invoke-Step 'Capacitor' { npx.cmd cap sync android }

    [IO.File]::WriteAllText("$root\android\local.properties", "sdk.dir=$($Sdk -replace '\\', '/')`n")

    # Gradle nests deep folders and this project's path is long, so build through a short drive letter.
    $letter = 'T', 'U', 'V', 'W', 'X', 'Y', 'Z', 'S', 'R', 'Q', 'P' |
        Where-Object { -not (Test-Path "${_}:\") -and -not (Get-PSDrive $_ -ErrorAction SilentlyContinue) } |
        Select-Object -First 1
    if (-not $letter) { throw 'No queda ninguna letra de unidad libre.' }
    subst "${letter}:" $root
    if ($LASTEXITCODE -ne 0) { throw "subst ${letter}: ha fallado." }
    $drive = "${letter}:"

    $gradleRan = $true
    Invoke-Step 'Gradle' {
        & "$drive\android\gradlew.bat" -p "$drive\android" :app:assembleDebug --console=plain
    }

    Copy-Item "$root\android\app\build\outputs\apk\debug\app-debug.apk" $apk -Force
    Write-Host ("`nListo: {0} ({1:N1} MB)" -f $apk, ((Get-Item $apk).Length / 1MB)) -ForegroundColor Green
}
finally {
    $ErrorActionPreference = 'Continue'
    if ($gradleRan) { & "$drive\android\gradlew.bat" -p "$drive\android" --stop | Out-Null }
    if ($drive) { subst $drive /D }
    if ($pushed) { Pop-Location }
    foreach ($name in $saved.Keys) { [Environment]::SetEnvironmentVariable($name, $saved[$name], 'Process') }
}
