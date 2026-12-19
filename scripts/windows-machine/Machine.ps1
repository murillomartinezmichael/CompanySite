[CmdletBinding(SupportsShouldProcess)]
param(
    [ValidateSet('Status','InstallConnector','RemoteDesktop')]
    [string]$Action = 'Status',
    [string]$Target,
    [string]$CloudflaredPath
)
$ErrorActionPreference = 'Stop'
$service = Get-Service -Name cloudflared -ErrorAction SilentlyContinue
switch ($Action) {
    'Status' {
        $state = if ($service) { $service.Status } else { 'Absent' }
        [pscustomobject]@{ Machine = $env:COMPUTERNAME; ConnectorService = "$state" }
    }
    'RemoteDesktop' {
        # Accept a canonical Tailscale IPv4 address only. Never enable inbound RDP.
        $ip = $null
        if (-not [Net.IPAddress]::TryParse($Target,[ref]$ip) -or $ip.ToString() -cne $Target) {
            throw 'Supply the target machine Tailscale IPv4 address.'
        }
        $bytes = $ip.GetAddressBytes()
        if ($bytes.Length -ne 4 -or $bytes[0] -ne 100 -or $bytes[1] -lt 64 -or $bytes[1] -gt 127) {
            throw 'Target must be in the Tailscale address range.'
        }
        if ($PSCmdlet.ShouldProcess($Target,'Open interactive Remote Desktop client')) {
            Start-Process "$env:SystemRoot\System32\mstsc.exe" -ArgumentList "/v:$Target"
        }
    }
    'InstallConnector' {
        if ($service) { throw "Cloudflared service already exists ($($service.Status)). Inspect it before making changes." }
        if (-not $PSCmdlet.ShouldProcess($env:COMPUTERNAME,'Install Cloudflare Tunnel service')) { return }
        $identity = [Security.Principal.WindowsIdentity]::GetCurrent()
        if (-not ([Security.Principal.WindowsPrincipal]$identity).IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)) {
            throw 'Open an elevated PowerShell on the target machine.'
        }
        $installDir = Join-Path $env:ProgramFiles 'cloudflared'
        $installed = Join-Path $installDir 'cloudflared.exe'
        if (-not (Test-Path -LiteralPath $installed)) {
            if (-not $CloudflaredPath) {
                $matchesFound = @(Get-ChildItem "$env:LOCALAPPDATA/Microsoft/WinGet/Packages/Cloudflare.cloudflared_*/cloudflared.exe" -File)
                if ($matchesFound.Count -ne 1) { throw 'Supply -CloudflaredPath pointing to the signed Cloudflare executable.' }
                $CloudflaredPath = $matchesFound[0].FullName
            }
            $null = New-Item -ItemType Directory -Path $installDir -Force
            if ((Get-Item -LiteralPath $installDir).Attributes -band [IO.FileAttributes]::ReparsePoint) { throw 'Unexpected installation directory link.' }
            [IO.File]::Copy((Get-Item -LiteralPath $CloudflaredPath).FullName,$installed,$false)
        }
        $exe = Get-Item -LiteralPath $installed
        $signature = Get-AuthenticodeSignature -LiteralPath $installed
        if ($signature.Status -ne 'Valid' -or $signature.SignerCertificate.GetNameInfo([Security.Cryptography.X509Certificates.X509NameType]::SimpleName,$false) -ne 'Cloudflare, Inc.') {
            throw 'Cloudflare publisher verification failed. Inspect the Program Files copy before retrying.'
        }
        $secret = Read-Host 'Paste a freshly issued token for this machine' -AsSecureString
        $ptr = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($secret)
        try {
            $token = [Runtime.InteropServices.Marshal]::PtrToStringBSTR($ptr)
            if ([string]::IsNullOrWhiteSpace($token)) { throw 'Missing tunnel token.' }
            & $exe.FullName service install $token *> $null
            if ($LASTEXITCODE -ne 0) { throw "Cloudflared installer exited $LASTEXITCODE." }
        } finally {
            Remove-Variable token -ErrorAction SilentlyContinue
            [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($ptr)
            $secret.Dispose()
        }
        (Get-Service cloudflared).WaitForStatus('Running',[TimeSpan]::FromSeconds(30))
        'Service running. Verify the intended connector is Healthy in Cloudflare.'
    }
}
