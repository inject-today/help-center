---
title: Missing Runtimes, Blank Window, and 0xc000007b Errors
description: Fixes missing VCRUNTIME140.dll/MSVCP140.dll errors, blank white Lynx windows, and 0xc000007b launch crashes.
category: errors
appliesTo: All versions
verifiedOn: 2026-12-02
---

### Symptom
One of the following occurs when opening Lynx:
- Windows reports `VCRUNTIME140.dll` or `MSVCP140.dll` was not found.
- The Lynx window opens completely blank or white.
- Launching fails with application error `0xc000007b`.

### Cause
Required Microsoft runtime dependencies (Visual C++ Redistributable or Edge WebView2) are missing or corrupted on your system.

### Fix
1. **For `VCRUNTIME140.dll` or `MSVCP140.dll` Not Found**  
   - Download and install the official [Microsoft Visual C++ Redistributable (x64)](https://aka.ms/vs/17/release/vc_redist.x64.exe).  
   - Restart Lynx once installation completes.  
   **Verification:** Lynx launches without any missing DLL dialogs.

2. **For Blank or White Lynx Window**  
   - Download and install the [Microsoft Edge WebView2 Runtime](https://developer.microsoft.com/microsoft-edge/webview2/) (the **Evergreen Bootstrapper** option works cleanly).  
   - Restart Lynx afterward.  
   **Verification:** The Lynx interface renders normally instead of showing a white screen.

3. **For Error `0xc000007b` on Launch (Damaged Runtimes)**  
   - Open **Windows Settings** -> **Apps** -> **Installed apps**.  
   - Locate **both** entries for **Microsoft Visual C++ 2015–2022 Redistributable** (`x86` and `x64`).  
   - Click the three-dots menu next to each one -> choose **Modify** -> click **Repair**.  
   - Restart your PC and relaunch Lynx.  
   **Verification:** Error `0xc000007b` is resolved and Lynx starts cleanly.

### Still not working?
Reinstall both the `x86` and `x64` Visual C++ packages fresh after uninstalling damaged entries, reboot Windows, and contact support on the [Lynx Discord](https://discord.gg/getlynx) with your Lynx version if the error persists.
