---
title: Version Mismatch or "No Roblox Instance Found"
description: Resolves Roblox version mismatch, "skipping check," and missing instance errors via clean version replacement or Fishstrap.
category: errors
appliesTo: All versions
verifiedOn: 2026-12-01
---

### Symptom
Madium reports a version mismatch, `"No Roblox instance found"`, or `"skipping check"` when attempting to inject.

### Cause
Your installed Roblox client version does not match the build Madium expects, or your Roblox installation directory contains stale version folders.

### Fix
1. **Method 1 — Wipe & Reinstall Roblox Versions**  
   - Close all Roblox and Madium processes completely.  
   - Press <kbd>Win</kbd> + <kbd>R</kbd>, type `%localappdata%\Roblox\Versions`, and hit Enter.  
   - Delete every folder inside `Versions`.  
   - Reinstall Roblox cleanly (or let Madium install the supported Roblox build using its UI) and retry injection.  
   **Verification:** Only the supported Roblox version folder remains and Madium injects without version errors.

2. **Method 2 — Use Fishstrap**  
   - Download and install [Fishstrap](https://fishstrap.app/).  
   - Follow the setup steps shown in the [Fishstrap Configuration Video Guide](https://streamable.com/t9z5fr).  
   **Verification:** Launching Roblox via Fishstrap clears "No Roblox instance found" and version mismatch checks.

### Still not working?
Check the announcements channel in the [Madium Discord Server](https://discord.gg/olemad) to confirm whether a recent Roblox update requires waiting for a Madium patch.
