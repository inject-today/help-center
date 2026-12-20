---
title: Antivirus Warnings, Missing Dependencies, and Injection Crashes
description: Resolves silent startup crashes, quarantined DLLs, and Roblox client mismatches when injecting Volt.
category: antivirus
appliesTo: All versions
verifiedOn: 2026-12-05
---

### Symptom
Volt disappears or closes silently on startup, fails to inject into Roblox, or crashes the Roblox client during attachment.

### Cause
Windows Defender or third-party antivirus quarantined a Volt `.dll`, required Visual C++/.NET runtimes are missing, or you are running an unsupported/outdated Roblox client (such as old downgrade scripts).

### Fix
1. **Restore Quarantined Files & Add Folder Exclusions**  
   - Open **Windows Security** -> **Virus & threat protection** -> **Protection history** and restore any quarantined Volt files.  
   - Go to **Manage settings** -> **Exclusions** -> **Add or remove exclusions** -> **Add an exclusion** -> **Folder** -> select your Volt directory.  
   **Verification:** Volt files remain intact and are not flagged on launch.

2. **Use the Official Roblox Client (Avoid Deprecated Setup Scripts)**  
   - Ensure you are running the official unmodified standalone Roblox Player (`RobloxPlayerBeta.exe`).  
   - **Do not** use older deprecated PowerShell downgrade scripts (such as `rbx-setup`), as they no longer work and cause crashes.  
   - If Roblox recently updated, check `#updates` in the Volt Discord and click **Check for Updates** in Volt once the matching build ships.  
   **Verification:** Volt attaches cleanly to the live Roblox client without crashing.

3. **Clean Reinstall (If Still Corrupted)**  
   - Completely remove old Volt files (using Windows Installed Apps or an uninstaller like Revo Uninstaller if needed), then redownload a fresh copy from the [official Volt website](https://volt.rs/) into your excluded folder.  
   **Verification:** A fresh install launches and injects cleanly.

### Still not working?
Enable a VPN ([Cloudflare WARP](https://one.one.one.one/)), verify all VC++ / .NET runtimes are repaired, and contact support via `#support` with your exact error text.
