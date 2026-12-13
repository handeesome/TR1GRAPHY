param(
  [ValidateSet('dev','check','build','test','ci')]
  [string]$Task = 'dev'
)
$ErrorActionPreference = 'Stop'
$originalPath = $env:Path
Push-Location (Join-Path $PSScriptRoot '..')
try {
  $nodeVersion = [version](& node -p 'process.versions.node')
  if ($nodeVersion -lt [version]'22.23.4') {
    $runtime = Join-Path $HOME '.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin'
    if (-not (Test-Path (Join-Path $runtime 'node.exe'))) {
      throw 'Install Node 24 before running this project.'
    }
    $env:Path = "$runtime;$originalPath"
  }
  if ($Task -eq 'ci') { & npm.cmd ci }
  else { & npm.cmd run $Task }
  if ($LASTEXITCODE -ne 0) { throw "npm failed with exit code $LASTEXITCODE" }
} finally {
  $env:Path = $originalPath
  Pop-Location
}
