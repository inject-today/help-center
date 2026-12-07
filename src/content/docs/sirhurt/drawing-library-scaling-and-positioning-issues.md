---
title: Drawing Library Scaling and Positioning Issues
description: Fixes misaligned script UI elements and Drawing library overlays by setting Windows Display Scaling to 100%.
category: other
appliesTo: All versions
verifiedOn: 2026-12-04
---

### Symptom
Interfaces or overlays rendered with SirHurt's Drawing library appear offset, oversized, or positioned incorrectly on screen.

### Cause
Windows DPI display scaling set above `100%` (such as `125%` or `150%`) shifts coordinate calculations used by the Drawing library.

### Fix
1. **Check Your Windows Display Scaling**  
   - Right-click an empty area on your Desktop and select **Display settings** (or open **Windows Settings** -> **System** -> **Display**).  
   - Look under **Scale & layout** -> **Scale**.  
   **Verification:** You can see the current percentage value (e.g., `125%`, `150%`).

2. **Set Display Scaling to 100%**  
   - Change the **Scale** dropdown to **100%**.  
   - Restart Roblox and SirHurt if prompted or if coordinates do not update immediately.  
   **Verification:** Drawing library overlays and script UIs render in their intended screen positions.

### Still not working?
Ensure Roblox is not using compatibility DPI overrides: right-click `RobloxPlayerBeta.exe` -> **Properties** -> **Compatibility** -> **Change high DPI settings** and verify no conflicting override is checked.
