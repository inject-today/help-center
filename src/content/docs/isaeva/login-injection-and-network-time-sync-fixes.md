---
title: Login, Injection, and Network / Time Sync Fixes
description: Resolves Isaeva login handshakes, verification errors, and injection loops by resetting the Windows network stack and syncing system time.
category: wont-open
appliesTo: All versions
verifiedOn: 2026-12-05
---

### Symptom
Isaeva fails during login handshake, displays `"Verification isn't available"`, hits an expired response error, or gets stuck in an injection loop.

### Cause
Desynchronized Windows system time breaks authentication/lease validation, or stale DNS/Winsock network state blocks Isaeva's login and update endpoints.

### Fix
1. **Synchronize Your Windows System Clock**  
   - Open **Windows Settings** -> **Time & language** -> **Date & time** -> click **Sync now**.  
   - *(Advanced CLI sync)* Open **Command Prompt as administrator** and run:  
     ```cmd
     net stop w32time
     w32tm /unregister
     w32tm /register
     net start w32time
     w32tm /config /manualpeerlist:"time.windows.com" /syncfromflags:manual /reliable:YES /update
     w32tm /resync /force
     ```
   **Verification:** Your Windows clock matches `time.windows.com` accurately.

2. **Reset DNS & Windows Network Stack**  
   - In **Command Prompt as administrator**, run each command in order:  
     ```cmd
     ipconfig /flushdns
     ipconfig /release
     ipconfig /renew
     netsh winsock reset
     netsh int ip reset
     ```
   **Verification:** All network commands complete without fatal errors.

3. **Restart Your PC & Retry**  
   - Reboot Windows so the Winsock and IP stack resets take effect, then relaunch Isaeva.  
   **Verification:** Isaeva logs in and attaches cleanly without handshake or loop errors.

### Still not working?
Check [https://isaeva.xyz/status](https://isaeva.xyz/status) to verify auth servers aren't under maintenance, and test with a VPN if your ISP filters `isaeva.xyz`.
