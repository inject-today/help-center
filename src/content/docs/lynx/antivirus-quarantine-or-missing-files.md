---
title: Antivirus Quarantine or Missing Files
description: Restores Lynx files quarantined by antivirus software and configures a safe folder exclusion.
category: antivirus
appliesTo: All versions
verifiedOn: 2026-12-02
---

### Symptom
Files vanish from your Lynx directory unexpectedly, or Lynx refuses to launch immediately after a Windows Security or third-party antivirus scan.

### Cause
Lynx injects code into another process and modifies memory—behavior that antivirus engines monitor closely and flag heuristically, much like debuggers and modding utilities.

### Fix
1. **Verify Your Download Source First**  
   - Only ever download Lynx directly from your official [Lynx Dashboard](https://panel.getlynx.gg/).  
   - If you are unsure whether a copy is authentic, delete it immediately and download a fresh build from the dashboard.  
   **Verification:** Your Lynx files originate strictly from `panel.getlynx.gg`.

2. **Restore Files From Quarantine**  
   - Open your antivirus software's **Quarantine** or **Protection history** (in **Windows Security** -> **Virus & threat protection** -> **Protection history**).  
   - Locate the flagged Lynx entry and choose **Restore**.  
   **Verification:** The quarantined files are restored to your Lynx folder.

3. **Add a Folder Exclusion**  
   - In **Windows Security** -> **Virus & threat protection** -> **Manage settings** -> **Exclusions** -> **Add or remove exclusions**, add an exclusion for the **Folder** where you store Lynx.  
   **Verification:** The Lynx folder is listed under exclusions.

4. **Restart Lynx to Restore Any Missing Helper Files**  
   - Launch Lynx again; it automatically re-downloads any missing helper files on startup.  
   **Verification:** Lynx starts cleanly and keeps all required files intact.

### Still not working?
If files continue to disappear despite exclusions, check whether a secondary third-party antivirus is installed alongside Windows Defender, or ask staff on the [Lynx Discord](https://discord.gg/getlynx) to verify false-positive detections.
