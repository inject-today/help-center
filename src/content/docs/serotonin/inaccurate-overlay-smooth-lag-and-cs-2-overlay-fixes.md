---
title: Inaccurate Overlay, Smooth Lag, and CS:2 Overlay Fixes
description: Fixes misaligned ESP/overlays, choppy overlay rendering, and CS:2 overlay visibility issues.
category: other
appliesTo: All versions
verifiedOn: 2026-12-06
---

### Symptom
- ESP boxes or overlays appear offset from players (**Inaccurate Overlay**).  
- ESP movement looks choppy or suffers from **smooth lag**.  
- *(CS:2)* The overlay fails to render in Counter-Strike 2.

### Cause
Windows high-DPI scaling shifts Roblox overlay coordinates, capped overlay frame pacing causes ESP stutter, and CS:2 requires Steam Overlay + low settings.

### Fix
1. **Fix Inaccurate / Offset Overlay (Roblox)**  
   - Right-click the Roblox process / `RobloxPlayerBeta.exe` and select **Properties**.  
   - Go to the **Compatibility** tab and check **Override high DPI scaling behavior**.  
   - Click **Apply** -> **OK**, then relaunch Roblox.  
   **Verification:** ESP and overlay visuals align accurately with in-game characters.

2. **Fix ESP Smooth Lag**  
   - Open Serotonin **Settings** and enable **Uncap Overlay**.  
   **Verification:** Overlay rendering runs smoothly at full refresh rate.

3. **CS:2 Overlay Fix**  
   - Enable **Steam Overlay** in Steam settings and set CS:2 in-game graphics settings to **Low**.  
   **Verification:** The CS:2 overlay renders properly.

*(Note: Controllers are not officially supported in Serotonin.)*

### Still not working?
Verify Roblox isn't running in exclusive fullscreen if overlays flicker, and restart both Roblox and Serotonin.
