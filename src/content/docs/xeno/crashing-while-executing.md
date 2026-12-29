---
title: Crashing While Executing
description: Resolves Roblox or Xeno crashes occurring during script execution.
category: crashes
appliesTo: All versions
verifiedOn: 2026-12-04
---

### Symptom
Roblox crashes immediately or shortly after executing a script through Xeno.

### Cause
Stale attach state in the current Roblox session, unstable network state, or corrupted Xeno files.

### Fix
1. **Reopen Roblox & Re-Attach**  
   - Close Roblox completely, open Xeno, relaunch Roblox, and attach again before executing.  
   **Verification:** Scripts execute without crashing the Roblox client.

2. **Reinstall Xeno Cleanly**  
   - If crashes continue across multiple scripts, delete your Xeno folder, download a fresh copy from the [official Xeno website](https://www.xeno.onl/home), and re-extract.  
   **Verification:** A fresh Xeno installation attaches and executes cleanly.

### Still not working?
Test with a simple `print("test")` script to confirm whether the crash is caused by a specific broken script rather than Xeno itself.
