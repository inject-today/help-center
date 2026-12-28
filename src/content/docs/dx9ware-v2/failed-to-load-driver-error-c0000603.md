---
title: 'Failed to Load Driver (Error: C0000603)'
description: Resolves driver load error C0000603 by completing initial setup exclusions and administrator configuration.
category: errors
appliesTo: All versions
verifiedOn: 2026-12-06
---

### Symptom
Launching or injecting DX9WARE fails with:  
`Failed to load driver. Error: C0000603`

### Cause
Windows security protections, missing system configuration from the Initial Setup guide, or running without Administrator privileges are blocking the DX9WARE driver from loading.

### Fix
1. **Complete Every Initial Setup Step**  
   - Carefully follow all steps in the [DX9WARE Initial Setup Guide](https://cultofintellect.com/docs/Products/DX9WARE/FAQ/SI/Initialsetup.html), including antivirus exclusions and Windows security settings.  
   **Verification:** Every prerequisite step in the setup guide is applied.

2. **Restart Your PC**  
   - Perform a full **Restart** (not Shutdown) so driver-loading changes take effect, ensure you are on an Administrator Windows account, and launch DX9WARE again.  
   **Verification:** DX9WARE loads its driver without throwing `C0000603`.

### Still not working?
Add the product's folder to **Windows Security -> Virus & threat protection -> Exclusions**, then extract a fresh download into it. If the issue persists, open a support ticket in the Cult of Intellect Discord using `/ticket create` in `#bot`.
