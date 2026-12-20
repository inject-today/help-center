---
title: Auto-Execute, Protections Settings, FPS Unlock, and Leave Workaround
description: Covers configuring Auto-Execute on Android/iOS, Protections toggles, FPS unlocker, and the Infinite Yield /leave workaround.
category: other
appliesTo: All versions
verifiedOn: 2026-12-06
---

### Symptom
You want scripts to run automatically on game join, cannot toggle Verify Teleports / Anti-Scam / Disable Robux, need an FPS unlocker, or the Roblox Leave button is missing.

### Cause
Auto-Execute requires placing `.txt`/`.lua` files into the exact `Autoexecute` directory and enabling the toggle in settings, while UI protection locks are documented in Delta's Protections guide.

### Fix
1. **Set Up Auto-Execute (Android & iOS)**  
   - Open Delta **Settings** (cog icon) and enable **Auto Execute**.  
   - **Android:** Use [ZArchiver](https://play.google.com/store/apps/details?id=ru.zdevs.zarchiver) to move scripts into `/storage/emulated/0/Delta/Autoexecute` (from `Delta/Scripts`).  
   - **iOS:** Use the **Files** app -> **On My iPhone -> Delta -> Delta -> Autoexecute** (you can generate `.txt` script files via [ajakteman txt generator](https://en.ajakteman.com/p/txt.html?m=1)).  
   **Verification:** Scripts inside `Autoexecute` run automatically upon joining an experience.

2. **Protections Settings (Verify Teleports / Anti-Scam / Disable Robux)**  
   - Review the official [Delta Protections Documentation](https://docs.deltaexploits.gg/protections) for configuring and unlocking protection toggles safely.  
   **Verification:** Protection settings behave as configured.

3. **FPS Unlock & Missing Leave Button Workarounds**  
   - **FPS Unlocker:** Execute:  
     ```lua
     loadstring(game:HttpGet("https://pastebin.com/raw/DW75YvwA"))()
     ```
   - **Leave Game (if Leave button won't appear):** Run Infinite Yield via the script below, then run `/leave`:  
     ```lua
     loadstring(game:HttpGet("https://raw.githubusercontent.com/EdgeIY/infiniteyield/master/source"))()
     ```
   **Verification:** FPS unlocks or `/leave` exits the experience cleanly.

### Still not working?
Test with a simple `print("test")` file in `Autoexecute` to verify the folder path is active before placing larger scripts.
