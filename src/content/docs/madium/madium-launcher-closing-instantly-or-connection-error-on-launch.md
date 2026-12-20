---
title: Madium Launcher Closing Instantly or Connection Error on Launch
description: Fixes the Madium launcher crashing immediately on startup or closing with a red "Connection error" message.
category: wont-open
appliesTo: All versions
verifiedOn: 2026-12-01
---

### Symptom
The Madium launcher closes immediately after opening, fails to launch afterward, or flashes a red **"Connection error"** before closing.

### Cause
Either Windows Defender is silently terminating/quarantining files in `%AppData%\Madium\Bin`, or your ISP/system root certificate store is failing to establish a secure TLS connection to Madium's servers.

### Fix
**Case A — Launcher Closes Without a Red "Connection Error":**
1. Temporarily turn off **Real-time protection** in **Windows Security** -> **Virus & threat protection** -> **Manage settings** (and ensure folder exclusions are configured).  
   **Verification:** Real-time protection is temporarily off and no third-party antivirus is active.
2. Close Roblox and Madium completely (verify in Task Manager). Press <kbd>Win</kbd> + <kbd>R</kbd>, type `%AppData%\Madium\Bin`, press Enter, and delete all files inside.  
   **Verification:** The `Bin` directory is empty.
3. Restart your PC. Launch Roblox first, then launch `Madium-launcher` with **Auto Attach** turned off, and inject.  
   **Verification:** The launcher opens cleanly and stays open.

**Case B — Launcher Closes With a Red "Connection Error":**
1. Download and connect to a VPN such as [Cloudflare WARP (1.1.1.1)](https://one.one.one.one/) or [ProtonVPN](https://protonvpn.com/) (select a server location close to your country for better speed).  
   **Verification:** Your VPN shows a connected status.
2. If a VPN does not resolve the connection error, refresh your Windows root certificates:  
   - Open **Command Prompt as administrator**.  
   - Run the following commands one after another:  
     ```cmd
     certutil.exe -generateSSTFromWU roots.sst
     certutil.exe -addstore -f Root roots.sst
     ```
   - Close Command Prompt after the second command completes.  
   **Verification:** Relaunching Madium connects without the red Connection error.

### Still not working?
Run the clean reset steps in the [Execution not working & clean reset guide](/madium/execution-not-working-clean-reset-guide/) or open a ticket in the [Madium Discord Server](https://discord.gg/olemad).
