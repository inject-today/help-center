---
title: Roblox Crashing When Executing a Script or Attaching
description: Distinguishes obfuscator-induced crashes from Solara bugs and explains submitting Roblox .dmp crash reports.
category: crashes
appliesTo: All versions
verifiedOn: 2026-12-06
---

### Symptom
Roblox freezes and closes right after attaching Solara or executing a script.

### Cause
Some script obfuscators crash Roblox if specific functions are unsupported or if the obfuscator as a whole does not support Solara. Otherwise, an internal crash occurred that generates a Windows `.dmp` dump file.

### Fix
1. **Rule Out Script Obfuscator Incompatibility**  
   - Test attaching and executing a plain, unobfuscated script such as `print("test")` (check <kbd>F9</kbd> console).  
   - If `print("test")` works fine and only one specific script crashes Roblox, that script's obfuscator is incompatible with Solara.  
   **Verification:** You confirm whether the crash happens on all scripts or only an obfuscated script.

2. **Collect & Submit the `.dmp` Crash Report (If Not an Obfuscator Issue)**  
   - If Roblox froze and then closed on attachment or normal scripts, press <kbd>Win</kbd> + <kbd>R</kbd>, paste:  
     ```text
     %localappdata%\Roblox\logs\crashes\reports
     ```
     and press Enter.  
   - Find the latest `.dmp` file matching the exact time Roblox crashed.  
   - Send that `.dmp` file to **Telegram (`@quiving`)** or **Email (`cmdsoftworks@proton.me`)**.  
   **Verification:** The `.dmp` crash dump is located and sent to the developer.

### Still not working?
Verify your Solara folder is excluded in Windows Security and ensure no third-party overlays (Discord, NVIDIA, RivaTuner) are hooking Roblox during attachment.
