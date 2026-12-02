---
title: VCRUNTIME140_1.dll Was Not Found (System Error)
description: Resolves missing Visual C++ runtime errors when launching Real.exe by installing or repairing VC++ 2015-2022 (x64).
category: errors
appliesTo: All versions
verifiedOn: 2026-12-01
---

### Symptom
Launching Real triggers a `Real.exe - System Error` popup stating that `VCRUNTIME140_1.dll` was not found.

### Cause
The Microsoft Visual C++ 2015–2022 Redistributable (x64) runtime library that `Real.exe` depends on is either missing or corrupted.

### Fix
1. **Download Microsoft Visual C++ 2015–2022 Redistributable (x64)**  
   Download the official installer directly from Microsoft: [Microsoft Visual C++ 2015-2022 Redistributable (x64)](https://aka.ms/vs/17/release/vc_redist.x64.exe).  
   **Verification:** `vc_redist.x64.exe` finishes downloading.

2. **Install or Repair the Runtime**  
   - Run `vc_redist.x64.exe`, accept the license terms, and click **Install**.  
   - If the runtime is already present on your machine, select **Repair** instead.  
   **Verification:** The installer completes and reports a successful setup or repair.

3. **Restart & Relaunch Real**  
   - Reboot Windows if the installer prompts for a restart, then launch Real again.  
   **Verification:** `Real.exe` starts without any missing DLL error.

### Still not working?
Re-run `vc_redist.x64.exe` once more to ensure clean registration. If the exact same DLL error persists after a second repair and reboot, capture a screenshot and send it to Real support.
