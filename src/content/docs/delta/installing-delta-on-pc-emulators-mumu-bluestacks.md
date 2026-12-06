---
title: Installing Delta on PC Emulators (MuMu & BlueStacks)
description: Covers setting up Delta on MuMu Player or BlueStacks, fixing BlueStacks parsing errors, and fixing MuMu 12 controls.
category: getting-started
appliesTo: All versions (Android on PC)
verifiedOn: 2026-12-06
---

### Symptom
You want to run Delta on Windows using an Android emulator, hit a BlueStacks `"Parsing error"`, or cannot move/use keyboard controls in MuMu Player 12.

### Cause
32-bit Android instances or Google Play Protect block APK parsing in BlueStacks, and MuMu 12's default keyboard scheme conflicts with Roblox's thumbstick controls.

### Fix
1. **Install Delta on MuMu Player or BlueStacks**  
   - Download [MuMu Player](https://mumuplayer.com/) or [BlueStacks](https://www.bluestacks.com/).  
   - Download the Delta APK from [deltaexploits.gg/delta-executor-android](https://deltaexploits.gg/delta-executor-android), drag/import the `.apk` into the emulator, and grant file permissions.  
   - **Video Guide:** [PC Emulator Download Tutorial](https://streamable.com/6rognl)  
   **Verification:** Delta installs and launches inside the emulator.

2. **Fix BlueStacks Parsing Error**  
   - Open BlueStacks **Multi-Instance Manager** and create/use a **64-bit** Android instance (Pie 64-bit / Android 11+).  
   - Disable **Google Play Protect**, enable **Install from unknown sources**, clear **Package Installer** cache/data, and re-download the APK cleanly.  
   **Verification:** The APK installs without parsing errors.

3. **Fix MuMu Player 12 Controls Not Working**  
   - Join a Roblox game -> open **Roblox Settings** -> set **Joystick mode** to **Dynamic Thumbstick**.  
   - Click the **Keyboard icon** on the MuMu sidebar -> open **PC Key Binding Plan** -> select **Don't use the scheme** -> click **`+`** to create a custom layout.  
   - **Video Guides:** [MuMu Control Fix 1](https://youtu.be/czd9KUNYdUA) · [MuMu Control Fix 2](https://youtu.be/1yWJLErpo2k)  
   **Verification:** Movement and camera controls respond normally in MuMu 12.

### Still not working?
Switch between MuMu Player and BlueStacks if one emulator exhibits hardware-virtualization conflicts on your CPU.
