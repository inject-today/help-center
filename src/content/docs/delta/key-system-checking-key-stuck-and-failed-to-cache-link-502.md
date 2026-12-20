---
title: Key System, Checking Key Stuck, and Failed to Cache Link (502)
description: Resolves key system countdown stalls, "checking key" loops, 502 cache errors, and Platoboost HWID resets.
category: key-system
appliesTo: All versions
verifiedOn: 2026-12-06
---

### Symptom
Delta gets stuck on `"checking key"`, displays `Failed to cache link (502)`, refreshes endlessly on the key system, or shows an expired link.

### Cause
Active VPNs block `"checking key"` connections, ad blockers prevent key-system timers from finishing, or iCloud Drive / stale Roblox app cache triggers `502` cache errors.

### Fix
1. **Fix `"Checking Key"` & Key System Countdown Stalls**  
   - **Turn OFF any VPN** if stuck on `"checking key"` inside Delta.  
   - On the key system website, **disable all ad blockers** and use a Chromium/privacy browser such as [Brave](https://brave.com/), [Opera](https://www.opera.com/), or Firefox (or **Incognito mode** / **Request Desktop Site**).  
   - Wait **5-10 seconds** on tasks before exiting and wait for the countdown to turn green (on iOS, use Linkvertise).  
   - **Video Guide:** [Key System Walkthrough](https://streamable.com/vvqroa) · [YouTube Playlist](https://www.youtube.com/watch?v=6YuizoCS8oo&list=PLyMg7wN9kOxmhkFht_HPC_-omQ3H8PAJZ&index=1)  
   **Verification:** The key system generates your 24-hour key cleanly.

2. **Fix `Failed to Cache Link (502)`**  
   - **iOS:** Open **Settings -> Apps -> Delta (or Roblox) -> Document Storage** and switch from `iCloud Drive` to **`On My iPhone`**.  
   - **Android (ColorOS):** Hold Roblox icon -> **App info -> Storage usage -> Clear cache**.  
   - **Android (OneUI):** Hold Roblox icon -> **`i` button -> Storage -> Clear cache**.  
   - If the `502` error persists on the key system web page, switch browsers or enable [Cloudflare 1.1.1.1](https://one.one.one.one/) or [ProtonVPN](https://play.google.com/store/apps/details?id=ch.protonvpn.android&hl=en) only while that page loads, then turn the VPN back off before Delta checks your key (see step 1).  
   **Verification:** The key link caches and opens cleanly.

3. **Reset HWID or Buy 30-Day Ad-Free Keys**  
   - **Platoboost HWID Reset:** [Platoboost reset page](https://auth.platoboost.app/reset)  
   - **Official 30-Day Keys (Android/iOS):** [Delta shop](https://shop.deltaexploits.gg/)  
   **Verification:** Your key activates on your current device.

### Still not working?
Switch between mobile data and Wi-Fi when opening expired links, and retry in Brave or Firefox Incognito.
