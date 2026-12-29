---
title: '"Couldn''t Read version.txt" or "16-Bit Applications Aren''t Supported"'
description: Fixes installer read and architecture errors caused by running an outdated Madium installer.
category: errors
appliesTo: All versions
verifiedOn: 2026-12-01
---

### Symptom
Launching the Madium installer produces `"version.txt not retrieved from repository"`, `"couldn't read version.txt"`, or `"16-Bit applications aren't supported"`.

### Cause
You are running an outdated Madium installer whose download endpoint or binary packaging is no longer valid.

### Fix
1. Delete your old Madium installer completely and do not reuse it.  
   **Verification:** The old installer executable is removed.

2. Download the current Madium installer using one of the official links below (**Madium's official downloads go through `work.ink` / `LootLabs`**):  
   - [Madium Installer (Work.ink)](https://work.ink/2nLR/madium-install)  
   - [Madium Installer (LootLabs)](https://links.lootlabs.gg/s?aCJ9SB8v)  
   **Verification:** A fresh installer downloads without errors.

3. Run the new installer and complete setup.  
   **Verification:** Madium retrieves `version.txt` cleanly and installs without the 16-bit application error.

### Still not working?
If Work.ink refuses to load or flags a false bypass error, follow the [Work.ink not loading or false bypass detection](/madium/workink-not-loading-or-false-bypass-detection/) guide.
