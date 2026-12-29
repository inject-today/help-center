---
title: Version Mismatch, Beta Builds, and SirStrap
description: Fixes attachment failures caused by mismatched Roblox builds or beta channels using launch order and SirStrap.
category: errors
appliesTo: All versions
verifiedOn: 2026-12-04
---

### Symptom
SirHurt refuses to attach to Roblox, or `bootstrapper.exe` reports that SirHurt is not updated for your current Roblox version.

### Cause
Your Roblox client is on a different build than the files currently in your SirHurt folder, or Roblox enrolled your client into a non-public **"Beta Build"** that `bootstrapper.exe` cannot match.

### Fix
1. **Launch Roblox First, Then Run `bootstrapper.exe`**  
   - Open Roblox first and leave it running in the background.  
   - Run `bootstrapper.exe` from your extracted SirHurt folder. The bootstrapper detects your running Roblox build and automatically downloads matching SirHurt files if available.  
   **Verification:** The bootstrapper locates matching files for your Roblox version and prepares SirHurt.

2. **Switch to SirStrap for Beta Builds / Random Versions**  
   - If `bootstrapper.exe` states that SirHurt is not updated for your build, your Roblox client may be stuck on a non-public **Beta Build**.  
   - Download and use [SirStrap](https://www.sirstrap.com/), an open-source custom Roblox launcher maintained by SirHurt's support team to prevent random version/beta mismatches.  
   **Verification:** Launching Roblox through SirStrap places your client on a supported build and SirHurt attaches cleanly.

### Still not working?
Ensure Roblox isn't silently running an older background instance in the system tray (see [Roblox running in background (minimize to tray)](/sirhurt/roblox-running-in-background-minimize-to-tray/)).
