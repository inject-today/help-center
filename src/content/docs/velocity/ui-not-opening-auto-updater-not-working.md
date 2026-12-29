---
title: UI Not Opening & Auto-Updater Not Working
description: Fixes Velocity failing to open or auto-update by verifying Bin files, installing runtimes, and adjusting VPN/WARP settings.
category: wont-open
appliesTo: All versions
verifiedOn: 2026-12-04
---

### Symptom
Velocity fails to launch, opens without its UI, is missing the decompiler/injector, or hangs during auto-updating.

### Cause
Antivirus software deleted core files from Velocity's `Bin` folder (`erto3e4rortoergn.exe`, `Decompiler.exe`), DNS filtering is blocking version checks, or `VelocityAPI.dll` is outdated.

### Fix
1. **Verify Your Velocity `Bin` Folder**  
   Ensure your `Bin` folder contains all three files:  
   - `erto3e4rortoergn.exe`  
   - `Decompiler.exe`  
   - `current_version.txt` (must match [getvelocity.llc/assets/current_version.txt](https://getvelocity.llc/assets/current_version.txt) — if that page won't load, your DNS is blocking it, so enable a VPN).  
   - **If any file is missing (or you have the injector but not the decompiler):** Add your Velocity folder to **Windows Security -> Virus & threat protection -> Exclusions**, delete the entire `Bin` folder, and relaunch `Velocity.exe` so the auto-updater redownloads everything cleanly.  
   **Verification:** All three files reappear in `Bin` and match the latest version.

2. **Install Dependencies & Restart**  
   Ensure `.NET 8.0 Desktop Runtime`, the [Microsoft Visual C++ Redistributable](https://learn.microsoft.com/cpp/windows/latest-supported-vc-redist) (direct x64 installer: [vc_redist.x64.exe](https://aka.ms/vs/17/release/vc_redist.x64.exe)), and DirectX are installed, then **restart your PC**.  
   **Verification:** Windows restarts cleanly with all runtimes registered.

3. **Toggle Cloudflare WARP / VPN**  
   - Install and enable [Cloudflare WARP](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/download/) if Velocity still won't open.  
   - Conversely, if you are **already** running a VPN and Velocity fails to open even with your Velocity folder excluded, **turn the VPN off** and retry.  
   **Verification:** Velocity reaches its update server and opens its UI.

4. **Clean Reinstall (If Auto-Updater Still Fails)**  
   - Force close Velocity in Task Manager (<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>Esc</kbd>).  
   - Delete your entire Velocity folder, make sure your Velocity folder is listed under **Windows Security -> Virus & threat protection -> Exclusions**, redownload the latest archive from the [official Velocity website](https://getvelocity.llc/), extract with WinRAR/7-Zip into it, and launch.  
   **Verification:** Velocity opens on the newest build cleanly.

### Still not working?
Open a ticket on the [Velocity Support Panel](https://getvelocity.llc/panel) with details on which steps you completed.
