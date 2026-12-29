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
1. **Add Folder Exclusion (If Files Are Flagged)**  
   Add your Xeno folder to **Windows Security -> Virus & threat protection -> Exclusions**, then extract a fresh download into it.  
   **Verification:** Xeno files are no longer quarantined.

2. **Disable Smart App Control (If Blocked by Windows)**  
   - Open **Windows Security** -> **App & browser control** -> **Smart App Control settings**.  
   - Click **Off** to disable it, then reinstall Xeno if required.  
   **Verification:** Windows allows Xeno to launch without a Smart App Control block.

:::caution
Once Smart App Control is off, many versions of Windows 11 won't let you turn it back on without a reset.
:::

### Still not working?
Delete the Xeno folder. Add your Xeno folder to **Windows Security -> Virus & threat protection -> Exclusions**, then extract a fresh download from the [official Xeno website](https://www.xeno.onl/home) into it.
