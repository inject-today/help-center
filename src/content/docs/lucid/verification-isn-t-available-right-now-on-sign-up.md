---
title: '"Verification Isn''t Available Right Now" on Sign-Up'
description: Resolves account registration failures caused by firewall rules blocking Lucid's verification service.
category: errors
appliesTo: All versions
verifiedOn: 2026-12-01
---

### Symptom
Attempting to create a new Lucid account fails with the message: `"Verification isn't available right now."`

### Cause
Windows Defender Firewall or a third-party firewall is blocking Lucid's outbound connection to the registration and verification endpoint.

### Fix
1. **Temporarily Disable Your Firewall**  
   - Open **Windows Security** -> **Firewall & network protection**.  
   - Select your active network profile (typically **Private network**) and toggle **Microsoft Defender Firewall** to **Off** temporarily. (If you use a third-party firewall, pause it from its system tray icon.)  
   **Verification:** The firewall status indicates protection is temporarily paused.

2. **Complete Account Registration**  
   - Reopen Lucid and submit your registration again.  
   **Verification:** Registration succeeds without the verification error.

3. **Re-enable Your Firewall**  
   - Return to **Windows Security** -> **Firewall & network protection** and turn your firewall back **On**.  
   - If prompted on future launches, allow Lucid through the firewall rather than leaving it disabled.  
   **Verification:** Your firewall is active again and Lucid stays authenticated.

### Still not working?
Ensure your Windows system clock is synchronized (**Settings** -> **Time & language** -> **Date & time** -> **Sync now**), as clock skew also breaks verification checks. If it still fails, test on another network or open a ticket with logs from `%localappdata%\Lucid\Logs\Interface`.
