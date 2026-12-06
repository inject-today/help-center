---
title: '"[loader] Can''t connect server : 0" Error'
description: Resolves MTX Launcher server connection errors by replacing outdated loaders with the latest build from matrixhubs.shop.
category: errors
appliesTo: All versions
verifiedOn: 2026-12-06
---

### Symptom
Running the MTX Launcher displays:  
`[loader] Can't connect server : 0`

### Cause
Your current Matrix Hub loader build is outdated or no longer compatible with the backend server.

### Fix
1. **Delete the Old Loader & Redownload**  
   - Close any open Matrix Hub processes and delete your outdated loader.  
   - Go to [https://matrixhubs.shop/](https://matrixhubs.shop/), click **Get Launcher**, and download the latest build.  
   **Verification:** Launching the fresh loader connects to the server without error `0`.

### Still not working?
Temporarily enable a VPN (such as Cloudflare WARP `1.1.1.1`) or allow the launcher through Windows Firewall if your ISP is blocking the connection.
