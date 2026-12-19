param([ValidateSet('Check','Deploy')][string]$Phase = 'Check')
$ErrorActionPreference = 'Stop'
$projectRoot = Split-Path $PSScriptRoot -Parent
Push-Location $projectRoot
try {
  $env:WRANGLER_SEND_METRICS = 'false'
  node node_modules/vitest/vitest.mjs run tests/redesign/access.test.ts tests/redesign/activation.test.ts tests/redesign/phase2.test.ts
  if ($LASTEXITCODE -ne 0) { throw 'Access regression gate failed.' }
  foreach ($config in @('services/access-provider/wrangler.operations.json','services/owner-auth/wrangler.operations.json')) {
    if ($Phase -eq 'Check') { node node_modules/wrangler/bin/wrangler.js deploy --config $config --dry-run }
    else { node node_modules/wrangler/bin/wrangler.js deploy --config $config }
    if ($LASTEXITCODE -ne 0) { throw "Worker phase failed: $config" }
  }
} finally { Pop-Location }
