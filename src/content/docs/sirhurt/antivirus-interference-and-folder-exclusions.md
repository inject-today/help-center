---
title: Antivirus Interference and Folder Exclusions
description: Prevents antivirus software from blocking SirHurt injection or deleting required runtime files via folder exclusions.
category: antivirus
appliesTo: All versions
verifiedOn: 2026-12-04
---

### Symptom
SirHurt fails to inject into Roblox, or essential files disappear from your SirHurt folder after extraction or launch.

### Cause
Because SirHurt injects into the Roblox process, several antivirus engines flag it as a heuristic false positive and silently quarantine or block the files needed for injection.

### Fix
1. **Add Your SirHurt Folder to Windows Security Exclusions**  
   - Open **Windows Security** -> **Virus & threat protection** -> **Manage settings** -> scroll down to **Exclusions** -> **Add or remove exclusions**.  
   - Click **Add an exclusion** -> **Folder** -> select the extracted SirHurt directory (e.g., on your Desktop).  
   **Verification:** Your SirHurt folder appears in the exclusions list.

2. **Re-extract Into the Excluded Folder**  
   - Add the product's folder to **Windows Security -> Virus & threat protection -> Exclusions**, then extract a fresh download into it.  
   **Verification:** All SirHurt files remain intact in the folder and injection proceeds cleanly.

### Still not working?
Re-extract a fresh copy of SirHurt into the excluded folder using [7-Zip](https://www.7-zip.org/) or [WinRAR](https://www.win-rar.com/start.html?&L=0) and launch as administrator.
