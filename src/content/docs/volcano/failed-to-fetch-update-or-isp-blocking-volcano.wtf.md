---
title: '"Failed to Fetch Update" or ISP Blocking volcano.wtf'
description: Resolves update-fetch errors and blocked volcano.wtf access caused by ISP filtering or firewall rules.
category: errors
appliesTo: All versions
verifiedOn: 2026-12-05
---

### Symptom
`VolcanoInstaller` displays `"Failed to fetch update! Your ISP is blocking access to volcano.wtf!"`, or `volcano.wtf` refuses to load in your browser.

### Cause
Your Internet Service Provider (ISP), local DNS resolver, or Windows Firewall is blocking outbound connections to `volcano.wtf`.

### Fix
1. **Connect Through a VPN or Alternative DNS**  
   - Enable a free VPN such as [Cloudflare WARP (1.1.1.1)](https://one.one.one.one/) or [ProtonVPN](https://protonvpn.com/), or switch your system DNS to `1.1.1.1` / NextDNS.  
   **Verification:** `volcano.wtf` loads in your browser and `VolcanoInstaller` fetches updates cleanly.

2. **Allow Volcano Through Firewall**  
   - Open **Windows Security** -> **Firewall & network protection** -> **Allow an app through firewall** and verify `VolcanoInstaller` / Volcano is not blocked on your active network profile.  
   **Verification:** Outbound update requests complete without connection errors.

### Still not working?
Test on a mobile hotspot or alternate network to confirm whether your router is filtering executor domains, and check the [Volcano Discord](https://volcano.wtf/discord.html) status channel.
