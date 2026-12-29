---
title: Crashes on Injection, Execution, or Black Screen on Launch
description: Fixes Velocity/Roblox crashes on attach or execution and black screens using exclusions, Fullscreen Optimizations, Fishstrap, and sfc /scannow.
category: crashes
appliesTo: All versions
verifiedOn: 2026-12-04
---

### Symptom
Roblox displays a **black screen** on launch, crashes immediately when Velocity injects, or crashes as soon as you execute a script.

### Cause
Antivirus deletion of the injector DLL, Windows Fullscreen Optimizations conflicting with rendering hooks, corrupted Roblox client files, or damaged Windows system files.

### Fix
1. **Exclude the Velocity Folder in Windows Security**  
   - Add your Velocity folder to **Windows Security -> Virus & threat protection -> Exclusions**, then extract a fresh download into it.  
   **Verification:** No files are quarantined when Velocity injects.

2. **Disable Fullscreen Optimizations (Fixes Inject Crashes & Black Screen)**  
   - Right-click `RobloxPlayerBeta.exe` (or `Bloxstrap.exe` / `Fishstrap.exe`) -> **Properties** -> **Compatibility** tab.  
   - Check **Disable fullscreen optimizations** -> **Apply** -> **OK**.  
   - **Video Guide:** [How to Disable Full-Screen Optimizations](https://www.youtube.com/watch?v=TqCfBjOjZiI)  
   **Verification:** Roblox renders normally without a black screen.

3. **Force Reinstall Roblox via Fishstrap**  
   - Download [Fishstrap](https://www.fishstrap.app/).  
   - Open Fishstrap **Settings -> Deployment** -> enable **Force Roblox Reinstallation** -> **Save**.  
   - Join a game via `roblox.com`, wait until loaded, then inject Velocity in-game (retry 2–3 times if needed).  
   - Test with `print("velocity print test")` and press <kbd>F9</kbd> in Roblox to verify output. *(If execution hangs, force-close Roblox by running this in Command Prompt:)*  
     ```cmd
     taskkill /im robloxplayerbeta.exe /f
     ```
   **Verification:** Print output appears in the <kbd>F9</kbd> console without crashing.

4. **Repair Corrupted Windows System Files (`sfc /scannow`)**  
   If Roblox still crashes immediately after executing or injecting:  
   - Open **Command Prompt as Administrator** and run:  
     ```cmd
     sfc /scannow
     ```
   - Wait for the scan to finish, **restart your PC**, and test again.  
   **Verification:** System File Checker finishes repairing corrupted system files.

5. **Last Resort — Control Flow Guard (Not Recommended)**  
   Only if every step above fails: search Start for **Exploit protection**, set **Control flow guard (CFG)** to **Off by default**, and restart. *(This lowers system exploit protection, so revert it if it does not help.)*

:::caution
Disabling Control Flow Guard lowers system-wide exploit protection. To turn it back on, go to **Windows Security -> App & browser control -> Exploit protection settings**, set **Control flow guard (CFG)** back to **"Use default (On)"**, and restart your PC.
:::

### Still not working?
Open a support ticket on the [Velocity Support Panel](https://getvelocity.llc/panel) and attach your `sfc /scannow` scan results.
