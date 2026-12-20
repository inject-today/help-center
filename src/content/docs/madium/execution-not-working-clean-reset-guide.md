---
title: Execution Not Working & Clean Reset Guide
description: Fixes broken script execution (including Kicia) by clearing bin/workspace caches or performing a clean Madium and Roblox reset.
category: wont-open
appliesTo: All versions
verifiedOn: 2026-12-01
---

### Symptom
Madium appears attached, but scripts (such as Kicia) fail to execute, fail to load after an update, or behave erratically.

### Cause
Corrupted files inside `%localappdata%\Madium\bin`, outdated script files in `%localappdata%\Madium\workspace`, or mismatched/corrupted Roblox client files inside `%localappdata%\Roblox\Versions`.

### Fix
1. **Clear `bin` and Test With a VPN (Try First)**  
   - Close both Roblox and Madium completely.  
   - Press <kbd>Win</kbd> + <kbd>R</kbd>, type `%localappdata%\Madium\bin`, press Enter, and delete all files inside.  
   - Restart your PC.  
   - Launch Roblox first, open the Madium launcher (with **Auto Attach** turned **Off**), and inject. Connecting to [Cloudflare WARP (1.1.1.1)](https://one.one.one.one/) or [ProtonVPN](https://protonvpn.com/) is also recommended.  
   **Verification:** Scripts execute normally after injection.

2. **Delete Old `workspace` Folder (If Specific Scripts Like Kicia Fail)**  
   - Close Madium completely.  
   - Press <kbd>Win</kbd> + <kbd>R</kbd>, paste `%localappdata%\Madium\`, press Enter, and delete the `workspace` folder.  
   **Verification:** Relaunching Madium recreates a clean `workspace` and scripts load properly.

3. **Full Clean Reset (`DeleteMadium.bat` + Clean Roblox Versions)**  
   If execution still fails:  
   - Close `Madium.exe`, `Loader.exe`, and `RobloxPlayerBeta.exe` in Task Manager (<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>Esc</kbd>).  
   - Run the Madium **Uninstall** option from the installer (if present).  
   - Press <kbd>Win</kbd> + <kbd>R</kbd>, type `%localappdata%\Roblox\Versions`, and delete all contents inside `Versions`.  
   - Download [DeleteMadium.bat](https://gofile.io/d/ZcvzeJXi) and run it as administrator (it preserves your `Scripts` and `Config` folders while wiping corrupted Madium files).  
   - Restart your PC, ensure Real-time protection is off or excluded, redownload Madium (accepting all prompts so it fetches the right Roblox version and Madium files), run the Bootstrapper as Administrator, and launch Roblox via the button at the top right next to **Run**.  
   **Verification:** Madium downloads fresh client files, launches Roblox, and executes scripts cleanly.

### Still not working?
Open a ticket in the [Madium Discord Server](https://discord.gg/olemad) and confirm you have already completed the clean reset steps.
