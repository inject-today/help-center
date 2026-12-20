---
title: WebView2 & EBWebView Permission Errors
description: Fixes Edge/WebView2 launch errors by granting filesystem permissions to the Madium EBWebView folder.
category: errors
appliesTo: All versions
verifiedOn: 2026-12-01
---

### Symptom
Madium displays an Edge/WebView2 or `EBWebView` initialization error on startup and cannot render its UI.

### Cause
Windows user permissions are restricting Madium from reading or writing to its local `EBWebView` cache directory.

### Fix
1. **Grant User Profile Folder Access (Try First)**  
   - Press <kbd>Win</kbd> + <kbd>E</kbd> to open File Explorer.  
   - Click the address bar, type `C:\Users\%USERNAME%\`, and press Enter.  
   - If Windows prompts you for access permission, click **Allow** or **Continue**.  
   - Restart Madium.  
   **Verification:** Madium opens its WebView UI without errors.

2. **Grant Read & Write Permissions on `EBWebView` (If Step 1 Fails)**  
   - Navigate to `C:\Users\%USERNAME%\AppData\Local\Madium\WebView\EBWebView`.  
   - Right-click the `EBWebView` folder -> **Properties** -> **Security** tab.  
   - Click **Edit**, allow **Read** and **Write** permissions for your user account, click **Apply**, and relaunch Madium.  
   **Verification:** The WebView permission error no longer appears.

3. **Alternative — Adjust TrustedInstaller Permissions**  
   - Open the Madium installation folder -> right-click -> **Properties** -> **Security** tab.  
   - Highlight **TrustedInstaller** in "Group or user names," click **Edit**, ensure **Read** and **Write** are checked, click **Apply**, and restart Madium.  
   **Verification:** Madium renders its WebView interface normally.

### Still not working?
Reinstall the [Microsoft Edge WebView2 Runtime](https://developer.microsoft.com/en-us/microsoft-edge/webview2/) (Evergreen Standalone Installer x64) and reboot your PC.
