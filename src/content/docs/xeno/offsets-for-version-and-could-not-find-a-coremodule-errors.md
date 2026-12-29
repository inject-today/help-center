---
title: '"Offsets for Version" and "Could Not Find a CoreModule" Errors'
description: Resolves version offset mismatches and CoreModule debug console errors by updating Xeno and matching Roblox builds.
category: errors
appliesTo: All versions
verifiedOn: 2026-12-04
---

### Symptom
- Xeno displays an `"Offsets for version ..."` error when attempting to attach.  
- Or the debug console prints `"Could not find a CoreModule"` and scripts fail to execute.

### Cause
Either Xeno is outdated (missing the latest CoreModule), or your installed Roblox build does not match the Windows Roblox version supported by the current Xeno release.

### Fix
1. **Update Xeno to the Latest Release (Fixes `CoreModule` Error)**  
   - Download the newest release of Xeno from the [official Xeno website](https://www.xeno.onl/home) (previous versions will not work).  
   - If you are already on the latest build and still see `"Could not find a CoreModule"`, reinstall Roblox and restart your PC.  
   **Verification:** Xeno launches on the current version and executes without CoreModule errors.

2. **Verify Supported Roblox Version (Fixes `Offsets for version` Error)**  
   - Check the current supported Windows Roblox version listed on [weao.xyz](https://weao.xyz/).  
   - If Xeno is updated for that build, right-click the **Windows Version** hash on [weao.xyz](https://weao.xyz/) and download the matching Roblox build (or update Xeno from the [official Xeno website](https://www.xeno.onl/home)).  
   **Verification:** Your Roblox version matches the supported Windows Roblox version and attaches without offset errors.

### Still not working?
If [weao.xyz](https://weao.xyz/) shows that Xeno has not yet updated for the newest Roblox build, wait for Xeno to push an update.
