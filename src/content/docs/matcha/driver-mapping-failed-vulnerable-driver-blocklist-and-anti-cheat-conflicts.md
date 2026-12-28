---
title: Driver Mapping Failed, Vulnerable Driver Blocklist, and Anti-Cheat Conflicts
description: Fixes "Failed to map driver", "Stuck at mapping driver", Nal errors, and kernel anti-cheat conflicts.
category: wont-open
appliesTo: All versions
verifiedOn: 2026-12-05
---

\### Symptom
Matcha fails with \`"Failed to map driver"\`, hangs at \`"Stuck at mapping driver"\`, throws \`"is there any anticheat or any antivirus running in the background?"\`, or hits a Vulnerable Driver Blocklist / Device Nal error.

### Cause
Windows \*\*Core Isolation\*\*, Microsoft's \*\*Vulnerable Driver Blocklist\*\*, lingering kernel anti-cheats/antiviruses, or failing to perform a full \*\*Restart\*\* (not Shutdown) block kernel driver mapping.

### Fix
1. \*\*Perform a Full Windows Restart (Not Shutdown)\*\*  
   - Press \`Win\` -> Power icon -> \*\*Restart\*\* before attempting to map (\`Shut down\` leaves Fast Startup kernel state cached).  
   - Ensure Pro users run the \*\*Pro loader\*\* and Standard users run the \*\*Standard loader\*\* from \`#download\`.  
   \*\*Verification:\*\* Windows performs a clean reboot.

2. \*\*Disable Core Isolation & Vulnerable Driver Blocklist\*\*  
   - Search Start for \*\*Core isolation\*\* and turn \*\*off\*\* everything inside it.  
   - Press \`Win + R\`, type \`regedit\`, navigate to \`HKEY_LOCAL_MACHINE\SYSTEM\CurrentControlSet\Control\CI\Config\`, and set \`VulnerableDriverBlocklistEnable\` to \`0\`. \*(If unable to disable, delete the \`RevocationList...\` record inside that key.)\*  
   - \*\*Restart your PC\*\*, then run \`map.exe\` (with Roblox closed) and open \`app.exe\` in-game.  
   \*\*Verification:\*\* Driver mapping completes without blocklist errors.

:::caution
When you are done, turn these protections back on: open \*\*Windows Security -> Device security -> Core isolation details\*\*, toggle \*\*Memory integrity\*\* and \*\*Microsoft Vulnerable Driver Blocklist\*\* back \*\*On\*\* (or set \`VulnerableDriverBlocklistEnable\` back to \`1\` in \`HKEY_LOCAL_MACHINE\SYSTEM\CurrentControlSet\Control\CI\Config\`), and restart your PC.
:::

3. \*\*Resolve Conflicting Anti-Cheats & Antivirus Exclusions\*\*  
   - Completely \*\*uninstall\*\* \*\*Riot Vanguard\*\* and \*\*FACEIT\*\*—merely disabling them is not enough.  
   - Add the product's folder to \*\*Windows Security -> Virus & threat protection -> Exclusions\*\*, then extract a fresh download into it.  
   - If you hit a Device Nal error, run [NalFix\](https://github.com/VollRagm/NalFix/releases/tag/1.0).  
   \*\*Verification:\*\* No conflicting kernel drivers are active.

### Still not working?
Use \*\*Usermode\*\* instead: open the \`usermode\` folder inside your Matcha directory and run \`app.exe\` directly inside a Roblox game (identical features without driver mapping).
