---
title: Roblox Couldn't Launch (Control Flow Guard Fix)
description: Disables Windows Control Flow Guard (CFG) for the patched Roblox executable when Roblox refuses to start.
category: wont-open
appliesTo: All versions
verifiedOn: 2026-12-01
---

### Symptom
Roblox fails to launch after being patched by Madium, or displays a `"roblox couldn't launch"` error.

### Cause
Windows Exploit Protection's **Control Flow Guard (CFG)** blocks the modified execution flow of the patched Roblox executable.

### Fix
1. Open the Start menu, search for **Windows Security**, and open it.  
   **Verification:** The Windows Security dashboard opens.

2. Click **App & browser control** -> scroll down and click **Exploit protection settings**.  
   **Verification:** The Exploit Protection window appears.

3. Switch to the **Program settings** tab -> click **Add program to customize** -> choose **Add exact file path**.  
   **Verification:** A file browser dialog opens.

4. Navigate to `%localappdata%\Roblox\Versions`, open your active patched version folder, and select the patched `RobloxPlayerBeta.exe` (or `roblox.exe`).  
   **Verification:** The executable is added to the Program settings list and its customization panel opens.

5. Scroll down to **Control flow guard (CFG)**, check **Override system settings**, and toggle the switch to **Off**.  
   **Verification:** CFG shows as overridden and set to Off.

6. Click **Apply**, then **restart your computer** for the policy to take effect.  
   **Verification:** After rebooting, patched Roblox launches normally through Madium.

:::caution
To turn Control Flow Guard (CFG) back on later, go to **Windows Security -> App & browser control -> Exploit protection settings -> Program settings**, select the Roblox executable, uncheck **Override system settings** (or set **Control flow guard (CFG)** back to **On**), and restart your PC.
:::

### Still not working?
Also disable **DEP (Data Execution Prevention)** under the same Exploit Protection settings (see the [Freezing, low FPS, and crash fixes](/madium/freezing-low-fps-and-crash-fixes/) guide).
