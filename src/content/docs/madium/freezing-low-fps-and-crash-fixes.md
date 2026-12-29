---
title: Freezing, Low FPS, and Crash Fixes
description: Resolves in-game freezing, low FPS, and Roblox crashes (including multi-instance crashes) while using Madium.
category: crashes
appliesTo: All versions
verifiedOn: 2026-12-01
---

### Symptom
Roblox freezes, suffers severe FPS drops, or crashes immediately upon injection, during gameplay, or when injecting into multiple game instances simultaneously.

### Cause
CPU limiter throttling, missing runtime dependencies, Windows Exploit Protection (CFG/DEP), conflicting overlays, leftover `Workspace`/`Bin` cache files, or race conditions from Auto Attach and simultaneous multi-instance injection.

### Fix
1. **Quick Performance & Settings Adjustments**  
   - **Restart your PC** first.  
   - Open Madium **Settings** and raise the **CPU Limiter** (around **90%** works best for most systems).  
   - Turn **Auto Attach** **Off**.  
   - Open Task Manager (<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>Esc</kbd>), locate `RobloxPlayerBeta.exe`, right-click -> **Go to details** -> right-click -> **Set priority** -> **High**.  
   **Verification:** FPS stabilizes and freezing stops.

2. **Disable Conflicting Overlays**  
   Turn off overlays such as **Xbox Game Bar**, **NVIDIA ShadowPlay / GeForce Overlay**, **Discord Overlay**, and **RivaTuner**, as they conflict with Madium's rendering hooks.  
   **Verification:** Roblox remains open without crashing upon injection.

3. **Multi-Instance Injection Order (If Crashing With Multiple Clients)**  
   - Turn **Auto Attach** **Off**.  
   - Wait until **all** Roblox instances have fully loaded into their games.  
   - Inject into each instance **one by one** rather than all at once. If one instance crashes, relaunch that instance and inject individually.  
   **Verification:** All instances stay running after injection.

4. **Configure Fishstrap Renderer & Dependencies**  
   - Use [Fishstrap](https://fishstrap.app/) as your bootstrapper. In Fishstrap settings -> **FFlags**, set your preferred renderer to **Direct3D 11** (avoid unnecessary custom FFlags to minimize crashes).  
   - Install **all** required runtimes (`.NET 8.0 Desktop`, `.NET 4.8`, `VC++ v14 x64 & x86`, `WebView2 Evergreen x64`, `DirectX` without Bing Bar) and restart your PC.  
   **Verification:** Dependencies are complete and Fishstrap launches Roblox under Direct3D 11.

5. **Disable CFG and DEP in Exploit Protection**  
   - Open **Windows Security** -> **App & browser control** -> **Exploit protection settings**.  
   - Disable **Control Flow Guard (CFG)** and **Data Execution Prevention (DEP)**, then **restart your PC**.  
   **Verification:** Crash rate drops after reboot.

:::caution
To turn these protections back on later, open **Windows Security -> App & browser control -> Exploit protection settings**, set **Control flow guard (CFG)** and **Data Execution Prevention (DEP)** back to **Use default (On)** (or uncheck **Override system settings** under **Program settings**), then restart your PC.
:::

6. **Clear Madium `Workspace` and `Bin` Folders**  
   - Close Madium and end `Loader.exe` in Task Manager (<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>Esc</kbd>) if locked.  
   - Press <kbd>Win</kbd> + <kbd>R</kbd>, open `%appdata%\Madium`, and delete the `Workspace` and `Bin` folders.  
   - Reopen Madium (or reinstall cleanly) and test again.  
   **Verification:** Fresh `Workspace` and `Bin` folders are created with no crashes.

### Still not working?
Please do not open crash-only tickets in Discord—these steps cover every supported mitigation for freezes and crashes. If a non-crash error remains, open a ticket in the [Madium Discord Server](https://discord.gg/olemad).
