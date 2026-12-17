---
title: Infinite Loading or Stuck Loading Fix
description: Fixes DX9WARE hanging indefinitely on loading via exclusions, Windows 11 24H2 compatibility toggle, and AV cleanup.
category: wont-open
appliesTo: All versions
verifiedOn: 2026-12-06
---

### Symptom
DX9WARE hangs indefinitely on loading and never completes injection into Roblox.

### Cause
Windows Defender or third-party antivirus software is blocking the loader, Defender definitions are outdated, or Windows Compatibility Mode is enabled (notably breaking DX9WARE on Windows 11 24H2).

### Fix
1. **Add Folder Exclusions & Update Windows Defender**  
   - Add your entire DX9WARE folder to **Windows Security -> Virus & threat protection -> Manage settings -> Exclusions**.  
   - Also check **Windows Security -> Virus & threat protection updates** and install any pending definition updates.  
   **Verification:** Your DX9WARE folder is excluded and Defender definitions are current.

2. **Disable Compatibility Mode (Windows 11 24H2)**  
   - Right-click your DX9WARE executable -> **Properties** -> **Compatibility** tab.  
   - Make sure **Run this program in compatibility mode for...** is **unchecked**, click **Apply** -> **OK**, and restart your PC.  
   **Verification:** Compatibility mode is disabled.

3. **Remove Conflicting Third-Party Antiviruses**  
   - Follow the official [Infinite Loading Docs](https://docs.cultofintellect.com/DX9WARE/FAQ/errors/#infinite-loading-loading-stuck): if you run Malwarebytes, Avast, Norton, McAfee, Bitdefender, or Kaspersky, disable or uninstall them and reboot.  
   **Verification:** DX9WARE finishes loading and injects cleanly.

### Still not working?
Run `/ticket create` in `#bot` on the Cult of Intellect Discord for staff assistance.
