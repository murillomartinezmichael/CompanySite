# Run interactively as the Windows account that will start the dedicated listener.
[CmdletBinding()]
param()
$ErrorActionPreference = 'Stop'
$directory = 'C:\Users\Michael\M3MM-RefreshPilot'
$identity = [Security.Principal.WindowsIdentity]::GetCurrent()
if ($identity.Name -ine 'MichaelsPC\Michael') { throw 'Run enrollment as MichaelsPC\Michael.' }
$allowed = @($identity.User.Value, 'S-1-5-18', 'S-1-5-32-544')
$item = Get-Item -LiteralPath $directory
if ($item.Attributes -band [IO.FileAttributes]::ReparsePoint) { throw 'Unexpected pilot directory link.' }
$acl = Get-Acl -LiteralPath $directory
if ($acl.GetOwner([Security.Principal.SecurityIdentifier]).Value -notin $allowed) { throw 'Unexpected pilot directory owner.' }
foreach ($rule in $acl.GetAccessRules($true, $true, [Security.Principal.SecurityIdentifier])) {
    if ($rule.AccessControlType -eq 'Allow' -and $rule.IdentityReference.Value -notin $allowed) {
        throw 'Pilot directory access requires review before enrollment.'
    }
}
$destination = Join-Path $directory 'refresh-pilot.clixml'
if (Test-Path -LiteralPath $destination) {
    throw 'A listener credential already exists. Use the separate rotation procedure.'
}
$secret = Read-Host 'Paste the dedicated listener secret saved as REFRESH_PILOT_TOKEN in the private refresh Worker' -AsSecureString
try {
    if ($secret.Length -lt 32) { throw 'The listener requires at least 32 characters.' }
    $secret | Export-Clixml -LiteralPath $destination -NoClobber
    Get-FileHash -LiteralPath $destination -Algorithm SHA256
} finally {
    $secret.Dispose()
}
