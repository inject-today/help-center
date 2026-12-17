---
title: Roblox Unsupported Version and Downgrading
description: Fixes version mismatch and wrong-channel errors using Bloxstrap/Fishstrap or the WEAO RDD downgrade tool.
category: errors
appliesTo: All versions
verifiedOn: 2026-12-05
---

### Symptom
Lumen reports an unsupported/outdated Roblox version, refuses to attach, or fails immediately after a surprise Roblox update.

### Cause
Your Roblox client is on a non-`LIVE` test channel, contains leftover files from a previous install, or Roblox pushed a patch before Lumen's matching update was released.

### Fix
1. **Force the `LIVE` Channel via Bloxstrap / Fishstrap (Or Reinstall Afresh)**  
   - Uninstall Roblox cleanly via **Windows Settings** -> **Apps** -> **Installed apps** (or Control Panel) and reinstall Roblox afresh, **or**  
   - Launch Roblox through [Bloxstrap](https://github.com/bloxstraplabs/bloxstrap/releases) or [Fishstrap](https://fishstrap.app/) to ensure your client is on the standard `LIVE` channel.  
   **Verification:** Roblox launches on the `LIVE` build and Lumen attaches cleanly.

2. **Downgrade Roblox During Update Downtime**  
   If Roblox just updated and Lumen's update is still in progress:  
   - Download the supported Roblox build using the [RDD Lumen LIVE Downloader](https://rdd.weao.gg/?channel=LIVE&binaryType=WindowsPlayer&includeLauncher=true&parallelDownloads=true&exploit=Lumen).  
   - Follow the [Step-by-Step Downgrading Video Tutorial](https://streamable.com/byg5lj) (ensure your antivirus is off or excluded for Lumen).  
   **Verification:** Roblox launches on the downgraded build and Lumen works until the new update ships.

### Still not working?
Check [weao.xyz](https://weao.xyz/) or `#announcements` in the Lumen Discord to confirm whether Lumen has pushed the update for the newest Roblox build, then restart Lumen.
