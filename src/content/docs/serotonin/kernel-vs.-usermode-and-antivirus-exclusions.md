---
title: Kernel vs. Usermode and Antivirus Exclusions
description: Explains when to choose Usermode vs. Kernel mode and fixes kernel driver loading errors.
category: wont-open
appliesTo: All versions
verifiedOn: 2026-12-06
---

### Symptom
The `Roblox Kernel` product errors when loading initially, prompts you to restart your PC, or fails to attach cleanly.

### Cause
Kernel mode loads a kernel driver that requires a clean Windows restart if cached or blocked by security software, whereas Usermode runs without kernel driver mapping.

### Fix
1. **Restart Your PC for Kernel Mode**  
   - If `Roblox Kernel` throws an initialization error or asks you to reboot, perform a full **Restart** (not Shutdown) and launch the loader again.  
   **Verification:** Kernel mode initializes cleanly after reboot.

2. **Switch to Usermode (Recommended Everyday Alternative)**  
   - If you keep running into driver/reboot headaches, use **Usermode** instead—per pinned staff guidance, there is no practical difference in safety, and you won't have to reboot every session.  
   **Verification:** Usermode attaches cleanly without kernel errors.

3. **Verify Antivirus Exclusions**  
   - Ensure your entire Serotonin folder is added to **Windows Security -> Virus & threat protection -> Manage settings -> Exclusions**.  
   **Verification:** Defender no longer interferes with the loader.

### Still not working?
Re-download the latest loader from [https://www.serotonin.win/dashboard](https://www.serotonin.win/dashboard) and verify all VC++ / DirectX runtimes are installed.
