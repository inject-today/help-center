---
title: UI Not Showing, D3DCOMPILER_43.dll, and Visual Engine Errors
description: Fixes missing UI overlays, blank windows, Visual Engine not found, and D3DCOMPILER_43.dll / VCRuntime errors.
category: errors
appliesTo: All versions
verifiedOn: 2026-12-05
---

### Symptom
Matcha opens with no UI when pressing <kbd>Insert</kbd>, displays `"Visual Engine not found"`, or fails with `D3DCOMPILER_43.dll` / `VCRuntime was not found`.

### Cause
Missing or corrupted Visual C++ Redistributables, missing DirectX runtime components, or pending Windows system updates (`IT Administrator` / permission errors).

### Fix
1. **Reinstall Visual C++ Redistributables Cleanly**  
   - Open **Control Panel** -> **Uninstall a program** (or **Settings -> Installed apps**) and uninstall **every** existing entry with `C++` in the name.  
   - Download and install fresh copies of [VC++ x64](https://aka.ms/vs/17/release/vc_redist.x64.exe) and [VC++ x86](https://aka.ms/vs/17/release/vc_redist.x86.exe).  
   **Verification:** Both `x86` and `x64` VC++ packages install cleanly.

2. **Install DirectX End-User Runtime**  
   - Download [DirectX End-User Runtime](https://www.microsoft.com/en-US/download/details.aspx?id=35), run it, and **uncheck "Install the Bing Bar"**.  
   **Verification:** DirectX setup completes without errors.

3. **Install Pending Windows Updates & Restart**  
   - Press <kbd>Win</kbd>, type `Windows Update`, install any pending updates, and **restart your PC**.  
   **Verification:** Pressing <kbd>Insert</kbd> displays the Matcha UI cleanly without DLL or Visual Engine errors.

### Still not working?
If you still see no UI after trying every staff/community fix, delete `C:\matcha` and rerun the loader (or verify no overlay/antivirus is blocking rendering).
