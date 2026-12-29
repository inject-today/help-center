---
title: Antivirus Warnings, SmartScreen, and Folder Exclusions
description: Configures Windows Security exclusions, SmartScreen, and Smart App Control so Madium files are not blocked or deleted.
category: antivirus
appliesTo: All versions
verifiedOn: 2026-12-01
---

### Symptom
Your browser blocks the Madium download as malicious, Windows Security quarantines `Loader.exe` or `Madium.exe`, or SmartScreen / Smart App Control prevents the launcher from opening.

### Cause
Memory-injection utilities trigger heuristic false positives in browsers and Windows Defender. Third-party antivirus suites and Windows Smart App Control aggressively block or delete unsigned loader binaries unless proper exclusions are set.

### Fix
1. **Add Folder Exclusions in Windows Security**  
   Add your Madium folder to **Windows Security -> Virus & threat protection -> Exclusions**, then extract a fresh download into it.  
   **Verification:** Your Madium folder is excluded in Windows Security.

2. **Add Required Folder Exclusions**  
   Open **Windows Security** (<kbd>Win</kbd> + <kbd>I</kbd> -> **Privacy & security** -> **Windows Security**) -> **Virus & threat protection** -> **Manage settings** -> scroll to **Exclusions** -> **Add or remove exclusions**. Click **+ Add an exclusion** -> **Folder** and add all three paths:  
   - `C:\Users\%USERNAME%\Downloads`  
   - `%AppData%\Madium\Bin` *(If the `Madium` or `Bin` folder does not exist yet, add the Downloads and `%temp%` exclusions first and run `Madium-launcher` once, or manually create `Madium\Bin` inside `%appdata%` and then add the exclusion.)*  
   - `%temp%`  
   **Verification:** All three directories appear in your Windows Security exclusion list.

3. **Disable SmartScreen & Cloud Protection (If Still Blocked)**  
   - Go to **Windows Security** -> **App & browser control** -> **Reputation-based protection settings** and turn **Off**:  
     - Check apps and files  
     - SmartScreen for Microsoft Edge  
     - Phishing protection (if present)  
     - Potentially unwanted app blocking  
   - Go back to **Virus & threat protection** -> **Manage settings** and turn **Off**:  
     - Cloud-delivered protection  
     - Automatic sample submission  
   **Verification:** SmartScreen no longer intercepts Madium executables.

4. **Disable Smart App Control (If Prompted)**  
   - Open **Windows Security** -> **App & browser control** -> **Smart App Control settings**.  
   - Toggle it to **Off** and confirm the prompt.  

   :::caution
   Once Smart App Control is off, many versions of Windows 11 won't let you turn it back on without a reset.
   :::

   **Verification:** Smart App Control reads "Off."

### Still not working?
Check the [Madium launcher closing instantly](/madium/madium-launcher-closing-instantly-or-connection-error-on-launch/) guide to clear stale files from `Bin`, or open a ticket in the [Madium Discord Server](https://discord.gg/olemad).
