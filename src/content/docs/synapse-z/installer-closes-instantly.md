---
title: Installer Closes Instantly
description: Resolves a virtualization-based security conflict that prevents the Synapse Z installer from running.
category: crashes
appliesTo: All versions
verifiedOn: 2026-11-20
---

## Symptom

The Synapse Z installer opens briefly and immediately closes without installing anything or displaying an error.

## Cause

Windows virtualization-based security features (Core Isolation, Hyper-V, Device Guard) are preventing Synapse Z's kernel-level component from loading. These security features must be disabled for the installer to function.

## Fix

1. **Disable Core Isolation**  
   - Open **Windows Security** → **Device security** → **Core isolation details**.  
   - Toggle **Memory integrity** to **Off**.  
   **Verification:** The Memory integrity toggle shows "Off."

2. **Modify the Registry**  
   - Press <kbd>Win</kbd> + <kbd>R</kbd>, type `regedit`, and hit Enter.  
   - Navigate to: `HKEY_LOCAL_MACHINE\SYSTEM\CurrentControlSet\Control\DeviceGuard`  
   - Find the value `EnableVirtualizationBasedSecurity` and set its data to `0`. If it does not exist, right-click → **New** → **DWORD (32-bit) Value**, name it `EnableVirtualizationBasedSecurity`, and set it to `0`.  
   **Verification:** The registry value reads `0`.

3. **Disable Device Guard via Group Policy**

   :::note
   `gpedit.msc` is not available on Windows Home editions. If you are on Windows Home, skip this step — the registry edit from Step 2 covers the same setting.
   :::

   - Press <kbd>Win</kbd> + <kbd>R</kbd>, type `gpedit.msc`, and hit Enter.  
   - Navigate to: **Computer Configuration** → **Administrative Templates** → **System** → **Device Guard**.  
   - Open **Turn On Virtualization Based Security** and set it to **Disabled**.  
   **Verification:** The policy shows "Disabled" in the Group Policy Editor.

4. **Disable Hypervisor Launch**  
   - Open **Command Prompt as administrator**.  
   - Run the following command:  
     ```cmd
     bcdedit /set hypervisorlaunchtype off
     ```
   **Verification:** The terminal displays "The operation completed successfully."

5. **Restart your PC**, then run the Synapse Z installer again.  
   **Verification:** The installer runs to completion and Synapse Z is installed.

## Still not working?

**Disable Control Flow Guard (CFG):**

1. Open the Start menu and search for **Exploit Protection**. Open the **Exploit Protection** system setting.
   **Verification:** The Exploit Protection settings panel opens.
2. Under the **System settings** tab, find **Control flow guard (CFG)**.
3. Change the dropdown from **"Use default (On)"** to **"Off by default"**.
   **Verification:** The dropdown reads "Off by default."
4. Approve the UAC prompt if one appears. Restart your PC.
   **Verification:** After reboot, the Synapse Z installer runs successfully.

:::caution
To re-enable these security features once finished:
- Re-enable **Core Isolation / Memory integrity** in **Windows Security -> Device security -> Core isolation details**.
- Re-enable **VBS** via Registry (`EnableVirtualizationBasedSecurity` = `1`) or **Group Policy** if modified.
- Re-enable **Hypervisor** via `bcdedit /set hypervisorlaunchtype auto` in an elevated Command Prompt.
- Set **Control flow guard (CFG)** back to **Use default (On)** in **Windows Security -> App & browser control -> Exploit protection settings**, then restart your PC.
:::

Ensure no other kernel-level anti-cheat or security software is running (e.g., Riot Vanguard, FACEIT). These can conflict with the same system components Synapse Z requires. Disable or uninstall them and try again.
