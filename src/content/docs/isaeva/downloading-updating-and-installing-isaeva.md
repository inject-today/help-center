---
title: Downloading, Updating, and Installing Isaeva
description: Covers downloading Isaeva from isaeva.xyz, checking live service status, and updating cleanly after major releases.
category: getting-started
appliesTo: All versions
verifiedOn: 2026-12-05
---

### Symptom
You are setting up Isaeva for the first time, need to check if Isaeva is updated for the current Roblox build, or hit errors after an update.

### Cause
Major Isaeva releases occasionally require a full web re-download from `isaeva.xyz` rather than an incremental patch, or Isaeva may be updating following a Roblox client patch.

### Fix
1. **Check Live Service Status**  
   - Visit the official [Isaeva Status Page](https://isaeva.xyz/status) (or use `/status` in `#commands` on Discord) to confirm Isaeva is online for the current Roblox build.  
   **Verification:** The status page shows Isaeva is operational.

2. **Download Only From `isaeva.xyz` (or Authorized Resellers)**  
   - Download the latest Isaeva client directly from the [official Isaeva website](https://isaeva.xyz/).  
   - If you are updating from an older build and see web-redownload notes in `#updates`, close `Isaeva.exe`, remove the old folder, and extract a fresh copy from `isaeva.xyz` into an excluded folder.  
   **Verification:** The latest `Isaeva.exe` launches cleanly.

3. **Use the Built-In Emulator Client**  
   - Launch Roblox **through Isaeva** (its emulator client) rather than trying to attach Isaeva to an un-emulated regular Roblox window, which can cause Roblox to close immediately.  
   **Verification:** Isaeva launches the emulated Roblox session and attaches cleanly.

### Still not working?
Open a private support ticket in `#tickets` on the Isaeva Discord with a description of what happened, what you expected, and screenshots or a short video.
