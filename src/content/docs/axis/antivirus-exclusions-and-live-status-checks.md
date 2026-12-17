---
title: Antivirus Exclusions and Live Status Checks
description: Prevents Windows Defender from deleting Axis files and explains checking live service status.
category: antivirus
appliesTo: All versions
verifiedOn: 2026-12-06
---

### Symptom
Windows Security deletes or blocks Axis files upon download or launch, or Axis stops working after a Roblox update.

### Cause
Windows Defender flags executor binaries as heuristic false positives, or Axis is temporarily offline following a Roblox patch.

### Fix
1. **Add Axis to Windows Security Exclusions**  
   - Open **Windows Security -> Virus & threat protection -> Manage settings -> Exclusions -> Add or remove exclusions** and add your Axis folder.  
   - **Video Guide:** [How to Add Axis to Windows Security Exclusions](https://www.youtube.com/watch?v=R7xgdt7vyes)  
   **Verification:** Axis files stay intact inside the excluded folder.

2. **Check Live Service Status**  
   - Visit [https://status.useaxis.cc/](https://status.useaxis.cc/) to confirm Axis is online before troubleshooting further.  
   **Verification:** Status confirms whether Axis is operational.

### Still not working?
Re-download a fresh copy from [https://useaxis.cc/download](https://useaxis.cc/download) into your excluded folder.
