---
title: API Migration, Connection Issues, and VPN Fixes
description: Resolves Volt connection, update-check, and startup errors using Check for Updates and a VPN.
category: errors
appliesTo: All versions
verifiedOn: 2026-12-05
---

### Symptom
Volt fails to connect to its backend, stalls during startup, or throws network/update errors.

### Cause
Volt migrated its website from `voltbz.net` to `https://volt.rs/` and its API endpoint from `api.voltbz.net` to `https://api.volt.rs/`. Outdated Volt builds or ISP/regional network filtering can block the connection.

### Fix
1. **Pull the Latest Update Inside Volt**  
   - Open Volt, go to the **Home** page, and click **Check for Updates** before relaunching—or close Volt completely and reopen it to pull the latest build pointing to `https://api.volt.rs/`.  
   **Verification:** Volt updates to the current build without API errors.

2. **Enable a VPN (Fixes Majority of Volt Issues)**  
   - As noted in Volt's official `#how-to-use` channel, **most Volt connection and launch issues are resolved by using a VPN**.  
   - Install and connect [Cloudflare WARP (1.1.1.1)](https://one.one.one.one/) or [ProtonVPN](https://protonvpn.com/), then relaunch Volt.  
   **Verification:** Volt connects to `https://api.volt.rs/` and opens normally.

### Still not working?
Confirm Windows Firewall is not blocking Volt outbound traffic, and test on an alternate network or mobile hotspot before contacting support.
