---
title: Missing mMCc2BoDiSDK64.dll and Antivirus / Firewall Blocks
description: Resolves mMCc2BoDiSDK64.dll system errors and antivirus/firewall interference with a clean reinstall and exclusions.
category: antivirus
appliesTo: All versions
verifiedOn: 2026-12-05
---

### Symptom
Launching Lumen displays `Lumen.exe - System Error: The code execution cannot proceed because mMCc2BoDiSDK64.dll was not found`, or Lumen files vanish after extraction.

### Cause
An incomplete update or Windows Defender / firewall quarantine removed `mMCc2BoDiSDK64.dll` or other required Lumen components.

### Fix
1. **Configure Folder Exclusions & Firewall Allowance**  
   - Open **Windows Security** -> **Virus & threat protection** -> **Manage settings** -> **Exclusions** -> **Add or remove exclusions** -> add a **Folder** exclusion for your Lumen directory.  
   - Allow Lumen through **Windows Firewall** if prompted on launch (or temporarily turn antivirus off while extracting).  
   **Verification:** Security software no longer removes Lumen files.

2. **Reinstall Completely From `getlumen.net`**  
   - Delete your broken Lumen folder and download a fresh copy directly from the [official Lumen website](https://getlumen.net/) into your excluded folder.  
   **Verification:** `mMCc2BoDiSDK64.dll` is present and Lumen launches without system errors.

### Still not working?
Ensure no third-party antivirus (such as McAfee, Norton, or Kaspersky) is silently quarantining the `.dll` alongside Windows Defender.
