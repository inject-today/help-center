---
title: Roblox Black Screen or Appears Frozen
description: Restores normal Roblox visuals when the game window appears black or frozen while using Lucid.
category: crashes
appliesTo: All versions
verifiedOn: 2026-12-01
---

### Symptom
The Roblox game window turns completely black or appears frozen after injecting Lucid, even though the game audio or background activity may still be running.

### Cause
Lucid's **3D Rendering** toggle has been disabled, which intentionally stops Roblox from drawing frames to reduce GPU usage while running scripts.

### Fix
1. Open the Lucid interface while attached to Roblox.  
   **Verification:** You can access Lucid's settings/controls.

2. Locate the **3D Rendering** setting and toggle it back **On** (enabled).  
   **Verification:** Roblox immediately resumes rendering normal 3D game visuals.

### Still not working?
If the screen remains black or genuinely unresponsive after confirming 3D Rendering is enabled, close Roblox completely, ensure no conflicting overlays (Discord, NVIDIA GeForce, RivaTuner) are hooking the window, and relaunch.
