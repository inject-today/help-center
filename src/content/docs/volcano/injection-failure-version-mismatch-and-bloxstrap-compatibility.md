---
title: Injection Failure, Version Mismatch, and Bloxstrap Compatibility
description: Resolves Volcano attachment failures and crashes caused by Roblox updates, Bloxstrap channel settings, or script compatibility.
category: wont-open
appliesTo: All versions
verifiedOn: 2026-12-05
---

### Symptom
Volcano fails to attach to Roblox, crashes Roblox immediately on launch/injection, or a script fails to run properly.

### Cause
Roblox recently updated and Volcano's matching build isn't live yet, a custom launcher like Bloxstrap is forcing an incompatible release channel, or the script uses unsupported functions.

### Fix
1. **Check Volcano Status & Update `VolcanoInstaller`**  
   - Check the `status` indicator and `#changelogs` in the [Volcano Discord](https://volcano.wtf/discord.html).  
   - If an update is live, reopen `VolcanoInstaller` to pull the matching build. If Volcano is waiting on an update after a Roblox patch, wait for the announcement before injecting.  
   **Verification:** Your Volcano build matches the current supported Roblox version.

2. **Check Bloxstrap / Custom Launcher Channel**  
   - Using Bloxstrap or FFlags is not detected as a ban risk on its own, but ensure Bloxstrap isn't forcing a test/beta channel that mismatches Volcano's supported `LIVE` build.  
   **Verification:** Roblox launches on the standard `LIVE` channel and Volcano attaches cleanly.

3. **Benchmark Script Compatibility With sUNC**  
   - If you want to verify executor function support, join the official sUNC test place (`133609342474444`) and execute:  
     ```lua
     loadstring(game:HttpGet("https://script.sunc.su/"))()
     ```
   **Verification:** sUNC prints a results URL you can inspect in your browser.

### Still not working?
Close all background `RobloxPlayerBeta.exe` processes in Task Manager (<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>Esc</kbd>), verify your Volcano folder exclusions, and relaunch Roblox before attaching.
