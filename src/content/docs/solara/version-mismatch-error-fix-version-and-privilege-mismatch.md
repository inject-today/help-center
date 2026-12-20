---
title: '"Version Mismatch" Error (Fix Version and Privilege Mismatch)'
description: Resolves Solara version mismatch prompts using Fix Version, RDD, live endpoint checks, and usermode/admin privilege matching.
category: errors
appliesTo: All versions
verifiedOn: 2026-12-06
---

### Symptom
Solara displays a `"Version mismatch"` prompt and refuses to attach to Roblox.

### Cause
Three situations trigger this error:
1. Solara's local version cache needs resetting (**Fix Version**).
2. Roblox updated to a newer build than Solara currently supports (the version in the mismatch prompt does not match Roblox's live endpoint).
3. **Privilege mismatch:** Roblox was launched as **Administrator**, while Solara runs in **usermode** by default and cannot read or interact with an elevated Roblox process.

### Fix
1. **Run `Fix Version` Inside Solara**  
   - Open Solara -> go to **Settings -> Solara -> Fix Version**.  
   **Verification:** Solara refreshes its version target and attaches normally.

2. **Check Live Roblox Endpoint & Use RDD (If Needed)**  
   - Compare the version shown in the mismatch prompt against Roblox's live endpoint: [clientsettings.roblox.com/v2/client-version/WindowsPlayer/channel/live](https://clientsettings.roblox.com/v2/client-version/WindowsPlayer/channel/live).  
   - Solara is not updated to the latest Roblox build **if and only if** the version in that endpoint does not match what you see in the mismatch prompt.  
   - If needed, use [RDD (Roblox Deployment Downloader)](https://rdd.weao.gg/) to download the specific Roblox build Solara supports.  
   **Verification:** Your Roblox build matches the version Solara supports.

3. **Match Privilege Levels (Usermode vs. Administrator)**  
   - Make sure Roblox is **not** running as Administrator (right-click `RobloxPlayerBeta.exe` -> **Properties -> Compatibility** -> uncheck **Run this program as an administrator**), **OR** run Solara as Administrator so both run at the same privilege level.  
   **Verification:** Solara reads the Roblox process cleanly without triggering a false version mismatch.

### Still not working?
Close all background `RobloxPlayerBeta.exe` processes in Task Manager (<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>Esc</kbd>) and relaunch both Roblox and Solara cleanly.
