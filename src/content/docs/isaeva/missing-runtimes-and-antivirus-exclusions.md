---
title: Missing Runtimes and Antivirus Exclusions
description: Installs all Visual C++, .NET, and DirectX dependencies required by Isaeva and configures Windows Defender exclusions.
category: antivirus
appliesTo: All versions
verifiedOn: 2026-12-05
---

### Symptom
Isaeva closes immediately, fails to unpack/launch, or loses files right after extraction.

### Cause
Windows Defender quarantined `Isaeva.exe` or helper files, or required Visual C++ (2005–2022), .NET Framework, and DirectX runtimes are missing.

### Fix
1. **Add Your Isaeva Folder to Windows Defender Exclusions**  
   - Open **Windows Security** -> **Virus & threat protection** -> **Manage settings** -> **Exclusions** -> **Add or remove exclusions**.  
   - Add a **Folder** exclusion for your Isaeva installation directory (e.g., `%USERPROFILE%\Desktop\Isaeva`).  
   **Verification:** Your Isaeva folder appears in the exclusions list and files are not quarantined.

2. **Install All Required Dependencies**  
   Download and install the required runtimes, then **restart your PC**:  
   - **Visual C++ 2015–2022 (x86 & x64):** [x86](https://aka.ms/vs/17/release/vc_redist.x86.exe) · [x64](https://aka.ms/vs/17/release/vc_redist.x64.exe) *(or install the full [VC++ All-in-One Package](https://techpowerup.com/download/visual-c-redistributable-runtime-package-all-in-one) covering 2005–2022)*  
   - **Microsoft .NET Framework 4.8:** [Download](https://go.microsoft.com/fwlink/?linkid=2088631) *(and enable **.NET Framework 3.5** in Windows Features, or by running this in an administrator Command Prompt:)*  
     ```cmd
     Dism /online /Enable-Feature /FeatureName:NetFx3 /All /NoRestart
     ```
   - **DirectX End-User Runtime:** [Download](https://download.microsoft.com/download/1/7/1/1718CCC4-6315-4D8E-9543-8E28A4E18C4C/dxwebsetup.exe) *(uncheck Bing Bar during setup)*  
   **Verification:** All runtimes install cleanly and Windows reboots.

### Still not working?
Close `Isaeva.exe` in Task Manager, delete your old Isaeva folder, and extract a fresh copy from the [official Isaeva website](https://isaeva.xyz/) directly into your excluded directory.
