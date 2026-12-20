---
title: Roblox Running in Background (Minimize to Tray)
description: Prevents Roblox from staying open in the system tray after closing by disabling tray minimization and startup launch.
category: wont-open
appliesTo: All versions
verifiedOn: 2026-12-04
---

### Symptom
SirHurt fails to detect a fresh Roblox session, reports an existing instance, or leaves stale Roblox processes running even after you close the game window.

### Cause
Roblox's **Minimize to tray when closed** and **Launch on startup** settings keep `RobloxPlayerBeta.exe` running silently in your Windows system tray after you close the window.

### Fix
1. **Disable Background Launch & Tray Minimization in Roblox**  
   - Open Roblox and go to **Settings** -> **Device Preferences**.  
   - Toggle **Launch on startup** to **Off**.  
   - Toggle **Minimize to tray when closed** to **Off**.  
   **Verification:** Both toggles are disabled in Roblox Device Preferences.

2. **Close Any Existing Tray Instance**  
   - Check the bottom-right Windows system tray (or Task Manager via <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>Esc</kbd>) and exit any lingering Roblox instance before relaunching.  
   **Verification:** Closing Roblox fully terminates `RobloxPlayerBeta.exe`.

### Still not working?
Restart your PC once to clear any locked background handles, then open Roblox cleanly before running SirHurt.
