---
title: Empty Velocity Tabs or Unable to Type in UI
description: Fixes blank editor tabs and unresponsive text input in Velocity by repairing Microsoft Edge WebView2.
category: errors
appliesTo: All versions
verifiedOn: 2026-12-04
---

### Symptom
Velocity opens, but its tabs appear completely empty or you cannot type inside the script editor.

### Cause
The Microsoft Edge WebView2 Runtime or `WebView2Loader.dll` is missing, corrupted, or blocked due to running under a non-administrator Windows account.

### Fix
1. **Check for `WebView2Loader.dll`**  
   Verify `WebView2Loader.dll` is present inside your Velocity folder. If it is missing, re-extract Velocity with antivirus exclusions enabled.  
   **Verification:** `WebView2Loader.dll` is visible alongside `Velocity.exe`.

2. **Reinstall WebView2 (x64 Evergreen Standalone Installer)**  
   - Download the **x64 Evergreen Standalone Installer** from [Microsoft Edge WebView2](https://developer.microsoft.com/en-us/microsoft-edge/webview2/?form=MA13LH).  
   - Confirm your Windows user account is an **Administrator** (not a restricted local standard account).  
   - Right-click the WebView2 installer and select **Run as administrator**.  
   **Verification:** WebView2 installation finishes cleanly.

3. **Restart PC & Relaunch Velocity**  
   - Reboot your PC and open Velocity again.  
   **Verification:** Velocity tabs render properly and accept keyboard input.

### Still not working?
Check if any third-party overlay or antivirus is sandboxing `msedgewebview2.exe`, and ensure your Velocity folder is excluded in Windows Security.
