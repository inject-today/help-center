---
title: Loader Failed to Connect, Updater Not Working, and Corrupted Directory
description: Fixes connection refused, "file or directory is corrupted and unreadable", and stalled auto-updater issues.
category: wont-open
appliesTo: All versions
verifiedOn: 2026-12-05
---

### Symptom
The loader displays `"Failed to connect"`, `"Connection Refused 1.2"`, or `"The file or directory is corrupted and unreadable"`, or the auto-updater fails to download updates.

### Cause
Running the loader from inside a compressed archive, Windows Defender blocking network/disk writes, or ISP filtering blocking Matcha's update servers.

### Fix
1. **Extract Properly & Exclude Matcha Folder**  
   - Extract all files out of the archive into `C:\matcha` (or `matcha-v2`), then add that folder to Windows Defender exclusions.  
   **Verification:** You are launching the loader from an extracted, excluded directory.

2. **Run the Updater Through a VPN**  
   - Enable [Cloudflare WARP (1.1.1.1)](https://1.1.1.1/), [ProtonVPN](https://protonvpn.com/), or [Windscribe](https://windscribe.com/) and run `updater.exe`.  
   **Verification:** The updater pulls the newest files without corruption or connection errors.

3. **Clean Redownload (If Still Failing)**  
   - Delete `C:\matcha`, clear browser cache if doing a manual download, redownload the loader from `#download`, and rerun it.  
   **Verification:** Matcha launches cleanly on the latest version.

### Still not working?
Try turning off all VPNs/proxies if they were already active, rebooting your PC, and retesting with a single clean VPN connection.
