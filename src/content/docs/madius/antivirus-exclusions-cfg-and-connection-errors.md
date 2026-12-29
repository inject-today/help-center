---
title: Antivirus Exclusions, CFG, and Connection Errors
description: Fixes "Error decoding response body", Roblox launch blocks (CFG), and Defender quarantines for Madius.
category: antivirus
appliesTo: All versions
verifiedOn: 2026-12-06
---

### Symptom
Madius fails with `"Error decoding response body"`, files disappear after extraction, or Roblox refuses to launch when patched.

### Cause
ISP/network filtering breaks response payloads, Windows Defender quarantines external binaries, or Control Flow Guard (CFG) blocks modified Roblox execution.

### Fix
1. **Fix `"Error Decoding Response Body"`**  
   - Install and connect a VPN such as [Cloudflare WARP (1.1.1.1)](https://1.1.1.1/), then relaunch Madius.  
   **Verification:** Response payloads decode cleanly without network errors.

2. **Fix `"Roblox Couldn't Launch"` (Disable CFG)**  
   - Open **Windows Security -> App & browser control -> Exploit protection settings -> Program settings**.  
   - Click **Add program to customize -> Add exact file path** and select `RobloxPlayerBeta.exe` inside `%localappdata%\Roblox\Versions\<current-version>\`.  
   - Scroll to **Control flow guard (CFG)**, check **Override system settings**, toggle to **Off**, click **Apply**, and **restart your PC**.  
   **Verification:** Roblox launches cleanly alongside Madius.

:::caution
To turn Control Flow Guard (CFG) back on later, open **Windows Security -> App & browser control -> Exploit protection settings** (and **Program settings** for `RobloxPlayerBeta.exe`), set **Control flow guard (CFG)** back to **Use default (On)** or uncheck **Override system settings**, then restart your PC.
:::

3. **Prevent Antivirus Deletions**  
   - Exclude your Madius directory in **Windows Security -> Virus & threat protection -> Exclusions** and avoid running conflicting third-party antiviruses.  
   **Verification:** Madius files stay intact on disk.

### Still not working?
Ensure your CPU supports `x86-64-v3` and open a ticket in the [official Discord server](https://discord.gg/olemad) if issues persist.
