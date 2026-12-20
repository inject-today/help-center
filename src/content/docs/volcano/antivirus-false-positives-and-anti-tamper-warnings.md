---
title: Antivirus False Positives and Anti-Tamper Warnings
description: Resolves Windows Defender deletions and unexpected message boxes triggered by Volcano's obfuscation and anti-tamper checks.
category: antivirus
appliesTo: All versions
verifiedOn: 2026-12-05
---

### Symptom
Windows Defender or third-party antivirus deletes `VolcanoInstaller` or Volcano files (`Win32/Wacatac` or similar), or Volcano displays an unexpected error/message box and exits.

### Cause
Volcano uses standard code obfuscation and anti-tamper safeguards to prevent reverse engineering:
- **Antivirus false positives:** Obfuscated memory-injection binaries are routinely flagged heuristically by Windows Security.
- **Anti-tamper triggers:** Running Volcano while reverse-engineering or decompilation tools (`dnSpy`, `ILSpy`, `IDA`) are open triggers anti-tamper protections.

### Fix
1. **Close Inspection / Debugging Tools**  
   - Make sure `dnSpy`, `ILSpy`, `IDA`, or similar memory/decompilation tools are closed before launching Volcano.  
   **Verification:** Volcano launches without triggering anti-tamper message boxes.

2. **Restore Quarantined Files & Add Folder Exclusions**  
   - Open **Windows Security** -> **Virus & threat protection** -> **Protection history** and restore any quarantined Volcano files.  
   - Go to **Manage settings** -> **Exclusions** -> **Add or remove exclusions** -> **Add an exclusion** -> **Folder** -> select your Volcano directory.  
   **Verification:** Volcano files remain intact and `VolcanoInstaller` runs without being deleted.

### Still not working?
Temporarily turn **Real-time protection** off during download/extraction, extract fresh files from the [official Volcano website](https://volcano.wtf/) into your excluded folder, and turn protection back on afterward.
