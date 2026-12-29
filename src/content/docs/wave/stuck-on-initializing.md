---
title: Stuck on "Initializing..."
description: Resolves a startup hang where Wave remains on the initialization screen and does not proceed.
category: wont-open
appliesTo: All versions
verifiedOn: 2026-11-19
---

### Symptom
Wave displays "Initializing..." indefinitely and never progresses to the main executor interface.

### Cause
Windows Defender or a third-party antivirus is blocking Wave's startup process, or the application lacks the necessary permissions to initialize its components. In some cases, this is a purely visual bug — the executor may actually be functional despite the display.

### Fix
1. **Before troubleshooting, test if it is a visual glitch.** Try executing a simple script (e.g., `print("test")`) to see if the executor is actually functional despite showing "Initializing..."  
   **Verification:** If the script executes, the display is a cosmetic bug — no further action is needed.
2. Add the product's folder to **Windows Security -> Virus & threat protection -> Exclusions**, then extract a fresh download into it.  
   **Verification:** The Wave folder is listed in Exclusions and contains a freshly extracted copy of Wave.
3. Close Wave completely, then right-click `Wave.exe` and select **Run as administrator**.  
   **Verification:** Wave launches past the "Initializing..." screen and reaches the main interface.

### Still not working?
Ensure all required dependencies are installed (.NET 8.0/6.0 runtimes and Visual C++ redistributables). Missing runtimes can also cause initialization hangs.
