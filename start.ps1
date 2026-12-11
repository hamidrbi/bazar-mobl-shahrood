param([switch]$Production)
$ErrorActionPreference = 'Stop'
Set-Location -LiteralPath $PSScriptRoot
if (-not (Test-Path -LiteralPath node_modules)) {
  npm ci
  if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
}
if ($Production) {
  npm run build
  if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
  npm start
} else {
  npm run dev
}
exit $LASTEXITCODE
