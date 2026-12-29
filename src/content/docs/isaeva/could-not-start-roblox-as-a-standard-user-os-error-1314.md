---
title: Could Not Start Roblox as a Standard User (OS Error 1314)
description: Permanently resolves OS error 1314 (ERROR_PRIVILEGE_NOT_HELD) when Isaeva fails to de-elevate privileges while launching Roblox.
category: wont-open
appliesTo: All versions
verifiedOn: 2026-12-05
---

### Symptom
When attempting to launch Roblox through Isaeva, an error appears stating:  
`could not start roblox as a standard user: a required privilege is not held by the client. (os error 1314)`

### Cause
Isaeva runs with Administrator privileges and attempts to spawn Roblox as a standard (unelevated) desktop process via `CreateProcessWithTokenW`. Windows blocks this with error `1314` (`ERROR_PRIVILEGE_NOT_HELD`) if your user account lacks the **"Replace a process level token"** (`SeAssignPrimaryTokenPrivilege`) user right, or if Roblox's protocol handler was installed under elevated rights.

### Fix
1. **Method 1 — Grant Token Privilege (Windows Pro / Enterprise)**  
   - Press <kbd>Win</kbd> + <kbd>R</kbd>, type `secpol.msc`, and press Enter.  
   - Go to **Security Settings** -> **Local Policies** -> **User Rights Assignment**.  
   - Open **Replace a process level token** and **Adjust memory quotas for a process**, click **Add User or Group...**, add your active Windows user account (or `Administrators`), and click **Apply** -> **OK**.  
   - **Sign out and sign back in** (or restart your PC).  
   **Verification:** Isaeva launches Roblox as a standard user without error 1314.

2. **Method 2 — Clean Standard-User Roblox Reinstall (Windows Home)**  
   - Uninstall Roblox via **Settings** -> **Apps** -> **Installed apps**, and delete `%localappdata%\Roblox`.  
   - Download a fresh installer from [roblox.com/download](https://www.roblox.com/download).  
   - Double-click to install **normally** (**never** right-click "Run as administrator").  
   **Verification:** Roblox protocol handlers register under standard user scope.

3. **Method 3 — 1-Click Explorer Shortcut Fallback (Windows Home)**  
   - Right-click Desktop -> **New** -> **Shortcut**, paste the following as the location, and name it **Roblox**:  
     ```text
     explorer.exe "roblox-player:1+launchmode:play"
     ```
   - Ensure **"Run this program as an administrator"** is **unchecked** on `RobloxPlayerBeta.exe` (`%localappdata%\Roblox\Versions\<version>\`).  
   **Verification:** Launching Roblox through the shortcut avoids token elevation conflicts.

### Still not working?
Update to the latest Isaeva build from the [official Isaeva website](https://isaeva.xyz/) (recent builds include improved standard/elevated session handling).
