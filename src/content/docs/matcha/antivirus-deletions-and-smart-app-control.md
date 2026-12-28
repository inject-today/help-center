---
title: Antivirus Deletions and Smart App Control
description: Prevents Matcha files from disappearing on their own and disables blocking Windows Smart App Control rules.
category: antivirus
appliesTo: All versions
verifiedOn: 2026-12-05
---

### Symptom
Matcha executables disappear from your folder automatically after extraction or launch, or Windows blocks the loader from opening.

### Cause
Windows Defender real-time scanning quarantines Matcha binaries as false positives, or Windows Smart App Control blocks unsigned executables.

### Fix
1. **Exclude Your Matcha Folder in Windows Security**  
   - Open **Windows Security** -> **Virus & threat protection** -> **Manage settings** -> **Exclusions** -> **Add or remove exclusions** -> add a **Folder** exclusion for `C:\matcha` (or your `matcha-v2` folder).  
   **Verification:** Matcha files stay intact after extraction and launch.

2. **Disable Smart App Control (If Blocked)**  
   - Open **Settings** -> **Privacy & security** -> **Windows Security** -> **App & browser control** -> **Smart App Control settings** -> set to **Off**.  
   *(Warning: On Windows 11, Smart App Control cannot be turned back on without resetting/reinstalling Windows.)*  
   **Verification:** Windows no longer blocks Matcha on startup.

:::caution
Once Smart App Control is off, Windows won't let you turn it back on without a reset.
:::

### Still not working?
Add the product's folder to **Windows Security -> Virus & threat protection -> Exclusions**, then extract a fresh download into it.
