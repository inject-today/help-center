---
title: Missing Visual Studio Redistributables
description: Resolves runtime errors caused by absent Visual C++ runtime libraries required by Potassium.
category: errors
appliesTo: All versions
verifiedOn: 2026-11-19
---

## Symptom

Potassium fails to launch or displays a runtime error referencing missing `.dll` files (e.g., `MSVCP140.dll`, `VCRUNTIME140.dll`) upon startup.

## Cause

The Visual C++ Redistributable runtime libraries that Potassium depends on are not installed on your system, or an outdated version is present.

## Fix

1. Navigate to the official [Microsoft Visual C++ Redistributable downloads page](https://learn.microsoft.com/en-us/cpp/windows/latest-supported-vc-redist).
   **Verification:** The Microsoft Learn page loads and displays download links for the latest supported redistributable packages.
2. Download and install **both** the x86 and x64 versions of the latest Visual C++ Redistributable.
   **Verification:** The installer completes without errors and reports a successful installation.
3. Restart your PC and relaunch Potassium.
   **Verification:** Potassium opens without any missing DLL errors.

## Still not working?

If the error persists after installing the latest redistributables, download and reinstall **both** the [x64](https://aka.ms/vs/17/release/vc_redist.x64.exe) and [x86](https://aka.ms/vs/17/release/vc_redist.x86.exe) packages directly from Microsoft's official [Latest supported Visual C++ Redistributable downloads](https://learn.microsoft.com/cpp/windows/latest-supported-vc-redist) page (or use **Repair** if they are already installed). Restart your PC after installation and try again.
