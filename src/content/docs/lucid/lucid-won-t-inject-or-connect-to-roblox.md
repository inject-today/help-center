---
title: Lucid Won't Inject or Connect to Roblox
description: Resolves injection failures, Hyperion emulation errors, and Roblox connection issues caused by modified client files or clock desynchronization.
category: wont-open
appliesTo: All versions
verifiedOn: 2026-12-01
---

### Symptom
Lucid fails to inject into Roblox, cannot establish a connection to the active client, or stops functioning immediately after you previously used a different executor.

### Cause
Lucid will not operate if your Roblox installation is emulating Hyperion, contains leftover file modifications from a previous executor, or is running out of sync with your system clock. Running without sufficient permissions or with corrupted local Lucid data can also block attachment.

### Fix
1. **Synchronize Your Windows System Clock**  
   Authentication and client-handshake checks require an accurate system clock.  
   - Open **Windows Settings** -> **Time & language** -> **Date & time**.  
   - Click **Sync now** under "Additional settings."  
   **Verification:** The "Last successful time synchronization" timestamp updates to the current time.

2. **Reinstall a Clean Copy of Roblox**  
   If you have used another executor that alters Roblox files, or if your installation is emulating Hyperion, remove the modified client completely:  
   - Uninstall Roblox via **Windows Settings** -> **Apps** -> **Installed apps**.  
   - Download and install a clean official build from [roblox.com/download](https://www.roblox.com/download), or launch using a clean bootstrapper such as [ExploitStrap](https://sirmemegithub.com/RealSlimShady2000/ExploitStrap/releases).  
   **Verification:** Roblox launches cleanly without leftover modifications from prior executors.

3. **Run Lucid as Administrator**  
   - Close Lucid completely.  
   - Right-click the Lucid executable and select **Run as administrator**.  
   **Verification:** A User Account Control (UAC) prompt appears and Lucid opens with elevated privileges.

4. **Clear Local Lucid Cache (If Issue Persists)**  
   - Press <kbd>Win</kbd> + <kbd>R</kbd>, type `%localappdata%`, and press Enter.  
   - Locate and delete the `Lucid` folder.  
   - Relaunch Lucid and attempt injection again.  
   **Verification:** Lucid generates a fresh local data folder and successfully attaches to Roblox.

### Still not working?
Ensure your Roblox client is not on an unsupported channel such as `zbeta` (see the [Lucid stopped working after a Roblox update](/lucid/lucid-stopped-working-after-a-roblox-update-zbeta-channel-mismatch/) guide). If problems persist, open a support ticket with your Lucid build number, a short video or screenshot, and logs from `%localappdata%\Lucid\Logs\Interface`.
