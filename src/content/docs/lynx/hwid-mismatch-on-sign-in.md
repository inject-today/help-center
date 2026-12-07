---
title: HWID Mismatch on Sign-In
description: Explains how to self-reset your hardware binding from the Lynx dashboard when switching PCs or upgrading hardware.
category: key-system
appliesTo: All versions
verifiedOn: 2026-12-02
---

### Symptom
Your sign-in attempt is rejected and the Lynx Login card displays an **HWID mismatch** reason.

### Cause
Each Lynx license is locked to a single PC at a time. Signing in from a new computer, reinstalling Windows, or replacing core hardware (such as your motherboard or boot drive) alters your hardware ID (HWID) and triggers the lock.

### Fix
1. **Perform a Self-Serve HWID Reset**  
   - Log in to your official [Lynx Dashboard](https://panel.getlynx.gg/).  
   - Use the self-serve **Reset HWID** option included with your license.  
   **Verification:** The dashboard confirms your previous hardware binding has been cleared.

2. **Sign In Again on Your Current PC**  
   - Relaunch Lynx and log in with your credentials.  
   **Verification:** Your license binds to the current machine and signs in without the HWID mismatch error.

### Still not working?
If the dashboard refuses your HWID reset (for instance, due to cooldowns or repeated hardware changes), open a support ticket on the [Lynx Discord](https://discord.gg/getlynx) for manual assistance.
