param(
  [Parameter(Mandatory = $true)][int]$ParentPid,
  [Parameter(Mandatory = $true)][string]$InstallDir,
  [Parameter(Mandatory = $true)][string]$StagedDir,
  [Parameter(Mandatory = $true)][string]$UpdateRoot,
  [Parameter(Mandatory = $true)][string]$ArchivePath,
  [Parameter(Mandatory = $true)][string]$SignaturePath,
  [Parameter(Mandatory = $true)][string]$Version
)

$ErrorActionPreference = 'Stop'
$InstallDir = [IO.Path]::GetFullPath($InstallDir)
$StagedDir = [IO.Path]::GetFullPath($StagedDir)
$UpdateRoot = [IO.Path]::GetFullPath($UpdateRoot)
$logPath = Join-Path $UpdateRoot 'apply-update.log'
$stageName = ".umbrellalib-new-$Version"
$backupName = ".umbrellalib-rollback-$Version"
$installStage = Join-Path $InstallDir $stageName
$rollback = Join-Path $InstallDir $backupName
$changesStarted = $false

function Write-UpdateLog([string]$Message) {
  try { Add-Content -LiteralPath $logPath -Value "$(Get-Date -Format o) $Message" -Encoding UTF8 } catch {}
}

function Show-UpdateError([string]$Message) {
  try {
    Add-Type -AssemblyName PresentationFramework
    [void][System.Windows.MessageBox]::Show($Message, 'UmbrellaLib update', 'OK', 'Warning')
  } catch {}
}

function Restore-PreviousInstall {
  foreach ($name in @('resources', 'UmbrellaLib.exe', 'portable.flag', 'README.txt')) {
    $current = Join-Path $InstallDir $name
    $saved = Join-Path $rollback $name
    if (Test-Path -LiteralPath $saved) {
      if (Test-Path -LiteralPath $current) { Remove-Item -LiteralPath $current -Recurse -Force }
      Move-Item -LiteralPath $saved -Destination $current -Force
    }
  }
  Write-UpdateLog "Restored the previous installation from $rollback"
}

try {
  if (-not (Test-Path -LiteralPath (Join-Path $StagedDir 'UmbrellaLib.exe') -PathType Leaf) -or
      -not (Test-Path -LiteralPath (Join-Path $StagedDir 'resources\node.exe') -PathType Leaf) -or
      -not (Test-Path -LiteralPath (Join-Path $InstallDir 'portable.flag') -PathType Leaf) -or
      -not (Test-Path -LiteralPath (Join-Path $InstallDir 'resources') -PathType Container)) {
    throw 'The update or current portable installation is missing required files.'
  }
  if (Test-Path -LiteralPath $installStage) { throw "Update staging already exists: $installStage" }
  if (Test-Path -LiteralPath $rollback) { throw "A recovery folder already exists and was kept: $rollback" }

  try {
    $parent = [Diagnostics.Process]::GetProcessById($ParentPid)
    # A recycled pid can belong to an unrelated process by now; only wait
    # when the process really is UmbrellaLib, otherwise proceed instead of
    # stalling 60s on a stranger and failing the update.
    $isApp = $false
    try { $isApp = $parent.ProcessName -eq 'UmbrellaLib' } catch { $isApp = $false }
    if ($isApp -and -not $parent.WaitForExit(60000)) { throw 'UmbrellaLib is still running. Close it and try the update again.' }
  } catch [ArgumentException] {}

  New-Item -ItemType Directory -Path $installStage | Out-Null
  Copy-Item -LiteralPath (Join-Path $StagedDir 'UmbrellaLib.exe') -Destination (Join-Path $installStage 'UmbrellaLib.exe')
  Copy-Item -LiteralPath (Join-Path $StagedDir 'resources') -Destination (Join-Path $installStage 'resources') -Recurse
  Copy-Item -LiteralPath (Join-Path $StagedDir 'portable.flag') -Destination (Join-Path $installStage 'portable.flag')
  if (Test-Path -LiteralPath (Join-Path $StagedDir 'README.txt') -PathType Leaf) {
    Copy-Item -LiteralPath (Join-Path $StagedDir 'README.txt') -Destination (Join-Path $installStage 'README.txt')
  }
  if (-not (Test-Path -LiteralPath (Join-Path $installStage 'resources\node-service.cjs') -PathType Leaf) -or
      -not (Test-Path -LiteralPath (Join-Path $installStage 'resources\scanner.cjs') -PathType Leaf)) {
    throw 'The staged update is missing a required service resource.'
  }

  New-Item -ItemType Directory -Path $rollback | Out-Null
  $changesStarted = $true
  foreach ($name in @('resources', 'UmbrellaLib.exe', 'portable.flag', 'README.txt')) {
    $current = Join-Path $InstallDir $name
    if (Test-Path -LiteralPath $current) { Move-Item -LiteralPath $current -Destination (Join-Path $rollback $name) }
  }
  foreach ($name in @('resources', 'UmbrellaLib.exe', 'portable.flag', 'README.txt')) {
    $newFile = Join-Path $installStage $name
    if (Test-Path -LiteralPath $newFile) { Move-Item -LiteralPath $newFile -Destination (Join-Path $InstallDir $name) }
  }

  $newExe = Join-Path $InstallDir 'UmbrellaLib.exe'
  $launched = Start-Process -FilePath $newExe -PassThru
  if ($launched.WaitForExit(15000)) { throw 'The updated app closed before its launch could be confirmed.' }

  Write-UpdateLog "UmbrellaLib $Version stayed open after restart; update confirmed."
  Remove-Item -LiteralPath $rollback -Recurse -Force
  Remove-Item -LiteralPath $installStage -Recurse -Force -ErrorAction SilentlyContinue
  Remove-Item -LiteralPath $ArchivePath -Force -ErrorAction SilentlyContinue
  Remove-Item -LiteralPath $SignaturePath -Force -ErrorAction SilentlyContinue
  Remove-Item -LiteralPath $UpdateRoot -Recurse -Force -ErrorAction SilentlyContinue
  exit 0
} catch {
  $message = "Update to $Version failed: $($_.Exception.Message)"
  Write-UpdateLog $message
  if ($changesStarted -and (Test-Path -LiteralPath $rollback)) {
    try {
      Restore-PreviousInstall
      Remove-Item -LiteralPath $rollback -Recurse -Force -ErrorAction SilentlyContinue
      Remove-Item -LiteralPath $installStage -Recurse -Force -ErrorAction SilentlyContinue
      Start-Process -FilePath (Join-Path $InstallDir 'UmbrellaLib.exe') | Out-Null
      $message += "`nYour previous version has been restored and reopened. The downloaded package remains in the temporary update folder: $UpdateRoot"
    } catch {
      $message += "`nRecovery needs attention. The previous files are in: $rollback"
      Write-UpdateLog "Recovery failed: $($_.Exception.Message)"
    }
  } elseif (Test-Path -LiteralPath $installStage) {
    Remove-Item -LiteralPath $installStage -Recurse -Force -ErrorAction SilentlyContinue
  }
  Show-UpdateError $message
  exit 1
}
