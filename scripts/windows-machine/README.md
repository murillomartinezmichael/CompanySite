# Windows machine setup

On November 5, 2026 at 8:46 p.m. EST the Windows refresh published 37 projects and 172 saved jobs. Private KV readback matched the validated snapshot. Michael's Mission Control screenshot showed the matching 01:46 UTC preparation time. This was a runner-initiated refresh. A dashboard-initiated run still needs verification.

Copy Machine.ps1 to the intended Windows machine. Run these commands from its folder:

    .\Machine.ps1 -Action Status
    .\Machine.ps1 -Action InstallConnector -WhatIf
    .\Machine.ps1 -Action InstallConnector

Rotate the exposed pilot tunnel token in Cloudflare first and review its connector list for unknown connections. Use a dedicated tunnel per machine. From elevated PowerShell, use the trusted installed Cloudflare binary (supply -CloudflaredPath if outside PATH). Paste the replacement token only at the masked prompt. The vendor installer receives it as a process argument; protect local administrator access. Check the service with Status and confirm the connector is Healthy under the intended tunnel in Cloudflare.

## Enrollment recovery record — November 5–6, 2026

The intended existing operations-refresh tunnel was visible as **Inactive**, with
zero replicas and no routes. An initial Windows service-install attempt failed
with `Cannot establish a connection to the service control manager: Access is denied.`
The effective PowerShell process was not elevated. Tunnel tokens were also
mistakenly pasted into a chat transcript. Their values are intentionally not
recorded here: treat every pasted token as exposed and rotate the currently
displayed tunnel token before retrying.

Recovery steps: open a new **Run as administrator** PowerShell window, confirm
its title begins `Administrator:`, obtain a newly rotated Windows replica token
from Cloudflare Dashboard > Networking > Tunnels > the intended tunnel > Add a
replica, and paste it directly into that local window. Never paste tokens into
chat, source control, notes, or screenshots. Confirm both the local service and
the dashboard's connector status are Healthy. An Inactive/zero-replica tunnel is
not a successful enrollment.

For an already configured Remote Desktop host, run this on your own Windows workstation, substituting its actual Tailscale IPv4 address:

    .\Machine.ps1 -Action RemoteDesktop -Target 100.64.0.1

Both machines need tailnet connectivity and the target must already allow your account to use RDP. Credentials go into the Windows client. This command opens the client only. Keep public port 3389 closed.

These are local operator commands for a future control center. Keep privileged installation and interactive desktop access separate from the refresh-only web runner. For rollback of a dedicated installation, verify the service belongs to this pilot before running cloudflared.exe service uninstall from elevated PowerShell.
