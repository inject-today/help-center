---
title: Downloading Xeno and Bypassing Blocked Sites
description: Walks through downloading Xeno from www.xeno.onl and resolving ISP or regional blocks with Cloudflare WARP.
category: getting-started
appliesTo: All versions
verifiedOn: 2026-12-04
---

### Symptom
You cannot access `www.xeno.onl`, or the download page fails to progress to the Xeno download.

### Cause
Your ISP or regional network is blocking Xeno's domain, or ad blockers/pop-ups are interfering with the download steps.

### Fix
1. **Bypass Network Blocks (If `www.xeno.onl` Won't Load)**  
   - Connect through [Cloudflare WARP](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/warp/download-warp/).  
   **Verification:** [https://www.xeno.onl/](https://www.xeno.onl/) loads properly.

2. **Download from the Official Site**  
   - Visit the official download site at [https://www.xeno.onl/](https://www.xeno.onl/).  
   - Complete any required download steps, close any pop-up ads, wait roughly **60 seconds** if prompted, and download Xeno.  
   **Verification:** The Xeno archive finishes downloading cleanly.

### Still not working?
Disable ad-blocking extensions temporarily on `www.xeno.onl` or test in an Incognito window.
