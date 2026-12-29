---
title: VCRUNTIME140_1.dll and Luau-LSP Errors
description: Resolves missing VCRUNTIME140_1.dll launch errors and Luau-LSP autocomplete definition errors.
category: errors
appliesTo: All versions
verifiedOn: 2026-12-04
---

### Symptom
- Launching Velocity triggers a `VCRUNTIME140_1.dll was not found` system error.  
- The editor displays Luau-LSP / script autocomplete type definition errors.

### Cause
The Visual C++ 2015–2022 Redistributable packages are missing, or the `luau-lsp` definition files (`globalTypes.RobloxScriptSecurity.d.luau`, `velocity.d.luau`, `docs.json`) under `%localappdata%\Velocity\assets\` are corrupted.

### Fix
1. **For `VCRUNTIME140_1.dll` Not Found**  
   - Download and run both [Visual C++ Redistributable (x86)](https://aka.ms/vc14/vc_redist.x86.exe) and [Visual C++ Redistributable (x64)](https://aka.ms/vc14/vc_redist.x64.exe).  
   - Follow the installer prompts (choose **Repair** if already installed) and restart if requested.  
   **Verification:** Velocity launches without any missing `VCRUNTIME140_1.dll` popup.

2. **For Luau-LSP / Autocomplete Errors**  
   - Close Velocity completely.  
   - Navigate to `C:\Users\%USERNAME%\AppData\Local\Velocity\assets\` and open the hash subfolder -> `luau-lsp`.  
   - Replace `globalTypes.RobloxScriptSecurity.d.luau`, `velocity.d.luau`, and `docs.json` with fresh copies (or delete the `assets` folder so Velocity redownloads clean definitions on next launch).  
   - Restart Velocity.  
   **Verification:** Luau-LSP autocomplete loads without errors.

### Still not working?
Install the latest packages from [Microsoft's Latest Supported Visual C++ Redistributable page](https://learn.microsoft.com/cpp/windows/latest-supported-vc-redist) (direct downloads: [x64](https://aka.ms/vs/17/release/vc_redist.x64.exe) / [x86](https://aka.ms/vs/17/release/vc_redist.x86.exe)) and reboot Windows.
