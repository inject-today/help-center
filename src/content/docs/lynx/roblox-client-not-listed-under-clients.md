---
title: Roblox Client Not Listed Under Clients
description: Resolves missing Roblox clients and "client bridge is unavailable" errors in Lynx through launch order, single-instance checks, and conflict removal.
category: wont-open
appliesTo: All versions
verifiedOn: 2026-12-02
---

### Symptom
Your active Roblox window does not appear under the **Clients** list inside Lynx, or Lynx displays an error stating that its client bridge is unavailable.

### Cause
Lynx's emulator loads automatically every time the game starts and cannot be disabled. If Roblox was opened before Lynx, if the unsupported Microsoft Store version is installed, if multiple Lynx instances are open, or if another overlay/unlocker is hooking Roblox, Lynx cannot detect the client.

### Fix
1. **Relaunch Roblox After Lynx Is Ready**  
   - Close Roblox completely.  
   - Open Lynx first, then launch Roblox again so Lynx's emulator attaches at startup.  
   **Verification:** Your Roblox instance appears under the Clients list in Lynx.

2. **Verify You Are Using the Official Roblox Player (Not Microsoft Store)**  
   - The Microsoft Store edition (`Windows10Universal`) is **not supported**.  
   - Open **Windows Settings** -> **Apps** -> **Installed apps**, uninstall the Microsoft Store Roblox app if present, and install the official standalone Roblox Player (matching the version supported on the [Lynx Status Page](https://getlynx.gg/status)).  
   **Verification:** Only the standalone web Roblox Player is installed.

3. **Run Only One Lynx Instance**  
   - If Lynx warns that its **client bridge is unavailable**, check Task Manager (<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>Esc</kbd>) and close every extra Lynx window/process so only a single instance is running.  
   **Verification:** Only one Lynx process is open and the client bridge error clears.

4. **Close Conflicting Tools & Overlays**  
   - Exit any other script executors, external FPS unlockers, and third-party overlays (Discord, NVIDIA GeForce Experience, RivaTuner), as they compete for the same process hooks.  
   **Verification:** No competing hook utilities are running alongside Roblox.

5. **Restart Both Applications & Check Version Support**  
   - Close both Roblox and Lynx completely, reopen Lynx, launch Roblox, and join a game.  
   - If Roblox recently updated, check the [Lynx Status Page](https://getlynx.gg/status) and follow the [Roblox updated / version mismatch](/lynx/roblox-updated-version-mismatch/) guide to downgrade temporarily.  
   **Verification:** Lynx lists your active Roblox client cleanly.

### Still not working?
Lynx automatically records diagnostic logs and crash reports. Open the [Lynx Discord](https://discord.gg/getlynx) and provide your Lynx version (displayed next to the wordmark in the title bar) along with what you tried. If staff requests logs, retrieve them before clearing them later via **Settings -> Client -> Clear Logs** and **Clear Crash Reports**.
