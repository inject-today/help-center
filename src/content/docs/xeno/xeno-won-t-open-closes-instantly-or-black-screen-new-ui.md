---
title: Xeno Won't Open, Closes Instantly, or Black Screen (New UI)
description: Resolves startup crashes, instant closes, and blank/black New UI screens by installing required runtimes, repairing system files, and resetting Xeno caches.
category: wont-open
appliesTo: All versions
verifiedOn: 2026-12-04
---

### Symptom
Xeno fails to open, closes immediately upon launch, or opens the New UI as a completely black or blank window.

### Cause
Missing or damaged runtime dependencies (Visual C++, .NET 8.0/10.0, WebView2, or Node.js), corrupted Windows system files, or broken local files in `%localappdata%\Xeno` / `%appdata%\Xeno`.

### Fix
1. **Install Required Runtimes**  
   - [Microsoft Visual C++ Redistributable (x64)](https://learn.microsoft.com/en-us/cpp/windows/latest-supported-vc-redist?view=msvc-170) *(choose **Repair** if already installed)*  
   - [.NET Runtime 8.0 (Windows, x64)](https://dotnet.microsoft.com/en-us/download/dotnet/8.0) *(required for the main UI)*  
   - [.NET Runtime 10.0 (Windows, x64)](https://dotnet.microsoft.com/en-us/download/dotnet/10.0) *(install if .NET 8.0 alone does not resolve it)*  
   - [Microsoft Edge WebView2 Runtime](https://developer.microsoft.com/en-us/microsoft-edge/webview2/?form=MA13LH) *(specifically fixes the New UI appearing completely black/blank)*  
   - [Node.js](https://nodejs.org/en) *(in rare cases where the New UI still fails to open)*  
   **Verification:** All required runtimes install cleanly.

2. **Repair System Files & Restart**  
   - Open **Command Prompt as administrator** and run both commands in order:  
     ```cmd
     sfc /scannow
     dism /online /cleanup-image /restorehealth
     ```
   - **Restart your computer** afterward.  
   **Verification:** Both scans complete and Windows reboots cleanly.

3. **Reset Corrupted Xeno Folders (If Still Not Opening)**  
   - Open Command Prompt as administrator (or <kbd>Win</kbd> + <kbd>R</kbd>) and run:  
     ```cmd
     taskkill /f /im Xeno.exe
     rmdir /s /q "%localappdata%\Xeno"
     ```
   - Press <kbd>Win</kbd> + <kbd>R</kbd>, type `%appdata%`, press Enter, and delete the `Xeno` folder if present.  
   - Relaunch Xeno.  
   **Verification:** Xeno opens and renders its UI normally.

### Still not working?
Ensure Smart App Control or Windows Defender is not blocking Xeno (see [Antivirus warnings and Smart App Control](/xeno/antivirus-warnings-and-smart-app-control/)).

:::caution
Once Smart App Control is off, many versions of Windows 11 won't let you turn it back on without a reset.
:::
