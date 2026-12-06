---
title: Matcha Lagging, Black Screen, Memory Leak, and Closing After 5 Seconds
description: Resolves low FPS, black screen bugs, high memory usage, and 5-second auto-closes in Matcha.
category: crashes
appliesTo: All versions
verifiedOn: 2026-12-05
---

### Symptom
Matcha causes severe lag/FPS drops, shows a black screen on launch, consumes excessive RAM (memory leak), or closes 5 seconds after opening even with antivirus off.

### Cause
Heavy UI blur/GPU scheduling overhead, uncapped FPS conflicts, fullscreen rendering bugs, or corrupted runtime state inside `C:\matcha`.

### Fix
1. **Fix Lag & Low FPS**  
   - Inside Matcha **Options**: turn **off Blur**, set **Usage** to **Low**, and turn **on Vertical Sync**.  
   - *(Normal Roblox only)* In **Options -> Roblox FPS Cap**, cap FPS slightly below your monitor refresh rate (e.g., `110–120` FPS on a `144 Hz` monitor) to boost Matcha FPS by 40–90 FPS.  
   - If still lagging: search Start for **Graphic Settings** -> **Advanced graphics settings** -> turn **Hardware-accelerated GPU scheduling** **Off** -> restart your PC.  
   **Verification:** Matcha UI and game framerate smooth out.

2. **Fix Black Screen Bug**  
   - Take Roblox out of fullscreen mode, delete `C:\matcha`, or uninstall and reinstall Roblox cleanly.  
   - If the black screen persists, perform a clean GPU driver reinstall using **DDU** ([Video Guide](https://www.youtube.com/watch?v=4fN6bgGJseU&t=425s)).  
   **Verification:** Matcha and Roblox render normally without a black screen.

3. **Fix Memory Leak or Closing After 5 Seconds**  
   - Delete the entire `C:\matcha` folder and rerun the loader to regenerate clean files.  
   **Verification:** Memory usage stays stable and Matcha remains open.

### Still not working?
Ensure all conflicting overlays are disabled and verify you are using the latest loader from `#download`.
