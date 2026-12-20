---
title: Scripts Not Working or Output Errors
description: Helps diagnose failing scripts using Lynx Output Redirection, function compatibility checks, and game-update verification.
category: other
appliesTo: All versions
verifiedOn: 2026-12-02
---

### Symptom
Lynx attaches to Roblox properly, but a script fails to execute, throws an error, or stops working in a specific experience.

### Cause
Script failures typically stem from syntax/runtime errors inside the script, calls to non-standard executor functions not implemented in Lynx, or recent game updates changing internal game paths.

### Fix
1. **Inspect Script Output Logs**  
   - Enable **Settings -> Client -> Output Redirection** inside Lynx to capture console output directly in Lynx, or press <kbd>F9</kbd> inside Roblox to view the Developer Console.  
   - Look for error messages and exact line numbers.  
   **Verification:** You can see the specific error message and line number produced by the script.

2. **Verify Function Compatibility**  
   - Scripts built exclusively for other executors sometimes rely on non-standard functions.  
   - Open the [Lynx Documentation](https://getlynx.gg/docs/troubleshooting) and press <kbd>Ctrl</kbd> + <kbd>K</kbd> to search whether the missing function exists in Lynx. If it is unsupported, contact the script's author.  
   **Verification:** You have confirmed whether the failing call is supported.

3. **Check for Recent Game Updates**  
   - Scripts that hook specific game internals break whenever that Roblox game updates. That requires an update from the script developer rather than Lynx.  
   **Verification:** Confirm whether other scripts run normally while only one game-specific script fails.

### Still not working?
If standard scripts fail across multiple games, check the [Lynx Status Page](https://getlynx.gg/status) or ask in the [Lynx Discord](https://discord.gg/getlynx) with your Lynx version (shown next to the title-bar wordmark) and the exact output error.
