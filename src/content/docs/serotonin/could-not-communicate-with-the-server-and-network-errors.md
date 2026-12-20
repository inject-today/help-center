---
title: '"Could Not Communicate With the Server" and Network Errors'
description: Resolves Serotonin server communication and network errors by routing traffic through Cloudflare WARP.
category: errors
appliesTo: All versions
verifiedOn: 2026-12-06
---

### Symptom
Serotonin displays `"Could not communicate with the server"` or a `"Network Error"` when launching or authenticating.

### Cause
Your ISP, local DNS, or router firewall is blocking or dropping connections to Serotonin's backend servers.

### Fix
1. **Install & Enable Cloudflare WARP**  
   - Go to the [Cloudflare 1.1.1.1 website](https://1.1.1.1/), download **Cloudflare WARP** for Windows, and complete installation.  
   - Turn Cloudflare WARP **On** (Connected) **before** launching Serotonin.  
   **Verification:** Cloudflare WARP shows Connected and Serotonin communicates with the server normally.

### Still not working?
Allow Serotonin through **Windows Defender Firewall** and test on a different network or mobile hotspot if your ISP continues to block the endpoint.
