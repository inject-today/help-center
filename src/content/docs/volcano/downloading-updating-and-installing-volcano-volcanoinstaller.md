---
title: Downloading, Updating, and Installing Volcano (VolcanoInstaller)
description: Covers downloading Volcano from volcano.wtf, updating via VolcanoInstaller, and avoiding extraction corruption.
category: getting-started
appliesTo: All versions
verifiedOn: 2026-12-05
---

### Symptom
You are installing Volcano for the first time, `VolcanoInstaller` fails to unpack, or Volcano stops working after a recent release.

### Cause
Running `VolcanoInstaller` without administrator permissions, extracting archives with Windows' built-in zip tool instead of 7-Zip/WinRAR, or running an outdated client build that hasn't pulled the latest update.

### Fix
1. **Download Only From the Official Website**  
   - Visit the [official Volcano website](https://volcano.wtf/) to download the latest `VolcanoInstaller`.  
   - *(Note: Volcano transitioned back to a free product; any previously issued licenses remain valid.)*  
   **Verification:** You have the official `VolcanoInstaller` from `volcano.wtf`.

2. **Extract Properly & Run as Administrator**  
   - If the download is archived, extract it using [7-Zip](https://www.7-zip.org/) or [WinRAR](https://www.win-rar.com/start.html?&L=0) into a dedicated folder—avoid Windows' default extractor.  
   - Right-click `VolcanoInstaller.exe` and select **Run as administrator**.  
   **Verification:** `VolcanoInstaller` unpacks and completes setup without permission or archive errors.

3. **Keep Volcano Updated After Roblox Patches**  
   - Whenever an update is pushed in the [Volcano Discord](https://volcano.wtf/discord.html), close Volcano completely and **reopen `VolcanoInstaller`** so it pulls the latest build.  
   **Verification:** Volcano launches on the newest supported release.

### Still not working?
If `VolcanoInstaller` fails to connect or closes immediately, check the [Failed to Fetch Update / ISP Blocking](/volcano/failed-to-fetch-update-or-isp-blocking-volcanowtf/) and [Antivirus False Positives & Anti-Tamper Warnings](/volcano/antivirus-false-positives-and-anti-tamper-warnings/) guides.
