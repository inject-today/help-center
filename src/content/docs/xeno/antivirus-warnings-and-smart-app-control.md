---
title: Antivirus Warnings and Smart App Control
description: Resolves Windows Security or Smart App Control blocks preventing Xeno from running or extracting cleanly.
category: antivirus
appliesTo: All versions
verifiedOn: 2026-12-04
---

### Symptom
Windows Defender quarantines a Xeno component, or Windows Smart App Control blocks Xeno from launching.

### Cause
While Xeno normally runs without disabling antivirus, Windows Security or Smart App Control can occasionally trigger heuristic false positives or block unsigned binaries.

### Fix
1. **Check Real-Time Protection (If Files Are Flagged)**  
   - Open **Windows Security** -> **Virus & threat protection** -> **Manage settings**.  
   - Temporarily toggle **Real-time protection** to **Off** (or add your Xeno folder under **Exclusions**).  
   **Verification:** Xeno files are no longer quarantined.

2. **Disable Smart App Control (If Blocked by Windows)**  
   - Open **Windows Security** -> **App & browser control** -> **Smart App Control settings**.  
   - Click **Off** to disable it, then reinstall Xeno if required.  
     *(Warning: on many versions of Windows 11, Smart App Control can't be turned back on without resetting Windows. Try a folder exclusion first.)*  
   **Verification:** Windows allows Xeno to launch without a Smart App Control block.

### Still not working?
Delete the Xeno folder, turn Real-time protection off temporarily, and extract a fresh download from the [official Xeno website](https://www.xeno.onl/home).
