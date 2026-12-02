---
title: Manifest Response Empty (WinHTTP Get Error) & ISP Blocking
description: Fixes WinHTTP manifest errors and blocked Madium web pages caused by Cloudflare rate-limiting or ISP filtering.
category: errors
appliesTo: All versions
verifiedOn: 2026-12-01
---

### Symptom
The bootstrapper throws `"Manifest Response Empty (WinHTTP get error)"`, or your browser fails to load Madium's website.

### Cause
Madium's backend is temporarily being rate-limited by Cloudflare due to high request volume, or your ISP is blocking access to the Madium domain.

### Fix
1. **Use Cloudflare WARP (Recommended)**  
   Download and enable [Cloudflare WARP (1.1.1.1)](https://1.1.1.1/) (free) to bypass ISP-level blocking and rotate your request path.  
   **Verification:** The Madium site loads and the bootstrapper retrieves the manifest without WinHTTP errors.

2. **Retry Later**  
   If Cloudflare rate-limiting is active even with a VPN, wait a short period and run the bootstrapper again once server traffic subsides.  
   **Verification:** The bootstrapper completes its manifest request normally.

### Still not working?
If both waiting and using a VPN fail, open a ticket in the [Madium Discord Server](https://discord.gg/olemad) for assistance.
