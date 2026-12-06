---
title: Not LIVE Channel, "Unable to Retrieve Data", and ESP Out of Place
description: Resolves Roblox version mismatches, data-fetch timeouts, and misaligned ESP via RDD, Fishstrap, or Usermode.
category: errors
appliesTo: All versions
verifiedOn: 2026-12-05
---

### Symptom
Matcha reports `"Unable to retrieve data from Roblox"`, `"Timed out fetching Roblox data"`, `"Not LIVE channel"`, unknown version errors, or ESP boxes render out of place.

### Cause
Your Roblox client is on an unsupported/non-`LIVE` channel or ahead of your local Matcha build, or Bloxstrap/Fishstrap settings are conflicting with data fetching.

### Fix
1. **Run `updater.exe` or Reinstall Official Roblox**  
   - Run `updater.exe` inside your Matcha folder to pull the latest build.  
   - Uninstall Roblox via **Control Panel** and reinstall a clean official copy (or test normal Roblox instead of Bloxstrap/Fishstrap if hitting `"Timed out fetching Roblox data"`).  
   **Verification:** Matcha recognizes your Roblox client without version errors.

2. **Use WEAO RDD to Match the `LIVE` Build**  
   - Download the supported `LIVE` Roblox build from [rdd.weao.gg](https://rdd.weao.gg/) (mirrors: [rdd.weao.xyz](https://rdd.weao.xyz/) · [rdd.whatexpsare.online](https://rdd.whatexpsare.online/)) with **Include Launcher** ticked.  
   - Extract the downloaded folder (**do not rename it**), launch `RobloxPlayerBeta.exe`, join a game, and inject Matcha. *(Run `weblauncher.exe` -> **Register** if you want browser links to launch this build.)*  
   **Verification:** ESP aligns properly and Roblox data loads cleanly.

3. **Configure Fishstrap Channel (Alternative)**  
   - Download [Fishstrap](https://fishstrap.app/) **only** from `fishstrap.app`. *(If you downloaded Fishstrap elsewhere, scan your PC with Malwarebytes/HitmanPro.)*  
   - Go to **Deployments** tab -> type `LIVE` in the channel box (if it auto-changes to `production`, leave it) -> set the dropdown to **Never change**.  
   **Verification:** Fishstrap keeps Roblox on a compatible build.

### Still not working?
Switch to **Usermode** inside your Matcha folder (`usermode\app.exe`)—launch it while already inside a Roblox game (no kernel mapping required).
