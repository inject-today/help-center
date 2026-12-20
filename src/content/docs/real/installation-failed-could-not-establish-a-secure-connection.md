---
title: Installation Failed ("Could Not Establish a Secure Connection")
description: Resolves RealSetup.exe connection and security-block failures using Windows Security preparation, a fresh installer, and Cloudflare One Client.
category: getting-started
appliesTo: All versions
verifiedOn: 2026-12-01
---

### Symptom
`RealSetup.exe` displays an **"Installation failed"** screen stating that it could not establish a secure connection or fails to complete setup.

### Cause
Your router, ISP, filtered network path, or Windows Security (Real-time protection / Smart App Control) is blocking or interrupting the installer before it can reach Real's download servers. Re-running a previously failed setup file can also retain stale state.

### Fix
1. **Prepare Windows Security Temporarily**  
   - Open **Windows Security** -> **Virus & threat protection** -> **Manage settings** and toggle **Real-time protection** to **Off** for the duration of the install.  
   - Open **App & browser control** -> **Smart App Control settings** and turn it **Off** if Windows blocks `RealSetup.exe`.  
   *(Warning: on many versions of Windows 11, Smart App Control can't be turned back on without resetting Windows. Try a folder exclusion first.)*  
   - *(Remember to turn Real-time protection back on after Real opens successfully.)*  
   **Verification:** Windows Security allows unsigned setup binaries to run temporarily.

2. **Download a Clean `RealSetup.exe`**  
   - Delete any older `RealSetup` files from your `Downloads` folder—do not reuse an installer that already failed.  
   - Visit the official [Download Real](https://projectreal.gg/download) page and download a fresh `RealSetup.exe`.  
   - If your browser blocks the download, press <kbd>Ctrl</kbd> + <kbd>J</kbd> (or open Downloads from the browser menu) and select **Keep**, **Allow**, or **Download unverified file** strictly for the official file from `projectreal.gg`.  
   **Verification:** A fresh `RealSetup.exe` is saved in your `Downloads` folder.

3. **Install & Connect Cloudflare One Client**  
   - Download [Cloudflare One Client](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/download/) and complete the setup.  
   - When prompted for a use case, choose **Private browsing**.  
   - Select **Traffic and DNS (UDP)** mode and press **Connect**.  
   **Verification:** Cloudflare One Client displays **Connected**. Keep it connected throughout installation.

4. **Run the Fresh Installer**  
   - Open the newly downloaded `RealSetup.exe` while Cloudflare One Client remains connected.  
   - If Windows SmartScreen displays a warning, click **More info** -> **Run anyway** (only for the official file from `projectreal.gg`).  
   - Click the blue **Download** button and wait until Real opens.  
   - Turn Windows Defender Real-time protection back **On** once Real launches.  
   **Verification:** Real finishes installing and launches to its main interface.

### Still not working?
Ensure you are on a stable Windows release (not a Windows Insider preview build) and confirm no third-party antivirus software is interfering. If installation still fails, contact Real support with a screenshot of the exact error.
