---
title: Crashes, Lag, and Collecting Crash Logs
description: Reduces in-game crashing/lag on Android and iOS and explains how to export crash logs via ZArchiver, LogFox, or iOS Analytics.
category: crashes
appliesTo: All versions
verifiedOn: 2026-12-06
---

### Symptom
Delta freezes, lags heavily, or crashes Roblox shortly after joining a game or executing scripts.

### Cause
Low free RAM, background apps/overlays competing for memory, heavy in-game graphics/VC/camera features, or broken auto-execute scripts.

### Fix
1. **Reduce Crashes & Free Memory**  
   - Clear Roblox/Delta cache, force stop background apps, and turn **off** Auto-Execute, Roblox Voice Chat, and Face Camera.  
   - Lower in-game Roblox graphics to minimum and test inside a simple baseplate game first.  
   - *(Android)* Remove Display Overlay permissions from unused apps; in **Developer Options**, set **Background process limit** to **Don't keep activities** or **At most 1 process**.  
   **Verification:** Gameplay and script execution stabilize without immediate crashes.

2. **Collect Crash Logs for Support**  
   - **iOS:** Open **Settings** -> search **Analytics & Improvements** -> **Analytics Data** -> locate the latest `roblox` crash file -> tap **Share**.  
   - **Android (Built-in):** Open [ZArchiver](https://play.google.com/store/apps/details?id=ru.zdevs.zarchiver) and check the `Delta/crashes` folder.  
   - **Android (LogFox):** Install [LogFox v2.0.6](https://github.com/F0x1d/LogFox/releases/tag/v2.0.6) (via Root, ADB, or Shizuku — [USB Debugging Guide](https://www.youtube.com/watch?v=XOaRBr8hOg4) · [Delta Docs](https://docs.deltaexploits.gg/)).  
   **Verification:** You have the crash log file ready to share in `#support`.

### Still not working?
Search [https://www.deltasupport.lol/](https://www.deltasupport.lol/) for your specific error message or post your crash log in the Delta Community support forum.
