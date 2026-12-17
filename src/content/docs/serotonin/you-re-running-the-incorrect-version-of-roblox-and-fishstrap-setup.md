---
title: '"You''re Running the Incorrect Version of Roblox" and Fishstrap Setup'
description: Fixes version mismatch errors by switching off the Microsoft Store app and configuring Fishstrap properly.
category: errors
appliesTo: All versions
verifiedOn: 2026-12-06
---

### Symptom
Serotonin displays `"You're running the incorrect version of Roblox"` or fails to detect the active Roblox client.

### Cause
You are running the unsupported Microsoft Store (`UWP`) version of Roblox, Roblox recently updated ahead of Serotonin, or Fishstrap is configured with incompatible deployment/crash-handler settings.

### Fix
1. **Check Outage Status & Use Official Web Roblox**  
   - Check `#product-status` (customer channel) or [WEAO](https://weao.xyz/) to verify Serotonin is updated for the current Roblox build; if outdated, wait for the update.  
   - Uninstall the Microsoft Store Roblox app if installed—Serotonin requires the **web version** of Roblox.  
   **Verification:** Only the standard web Roblox Player is installed.

2. **Install & Configure Fishstrap**  
   - Download [Fishstrap](https://github.com/fishstrap/fishstrap/releases/tag/v2.9.2.2) (or from [fishstrap.app](https://fishstrap.app/)), run the `.exe`, and complete setup.  
   - Open Fishstrap -> go to the **Deployment** tab:  
     - Enable **Force Roblox Reinstallation**  
     - Set **Channel** to `production`  
     - Set **Automatic Channel Change Action** to `never`  
   - **Important:** Make sure the setting to **Disable `RobloxCrashHandler`** is **NOT** enabled.  
   **Verification:** Roblox launches cleanly through Fishstrap on `production` and Serotonin attaches without version errors.

### Still not working?
Restart your PC after reinstalling Roblox through Fishstrap, then launch Serotonin with administrator permissions.
