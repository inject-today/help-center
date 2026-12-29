---
title: Auth Errors, Changing Keys, and HWID Resets
description: Resolves "Free key is locked to a different device" and "Timestamp error" messages, plus registry key clearing and paid HWID resets.
category: key-system
appliesTo: All versions
verifiedOn: 2026-12-04
---

### Symptom
Velocity rejects your key with `"Free key is locked to a different device"`, shows `"Timestamp error"`, or you need to replace a saved key / reset a paid HWID.

### Cause
Background software or antivirus interferes with HWID generation, your Windows clock is out of sync, an old key is cached in the Windows Registry, or your paid key is bound to a previous PC.

### Fix
1. **"Free Key Is Locked to a Different Device"**  
   - Add your Velocity folder to **Windows Security -> Virus & threat protection -> Exclusions**, then extract a fresh download into it.  
   - Close any background hooking software that interferes with Velocity's HWID check, then try again.  
   **Verification:** Velocity validates your free key on the current device.

2. **"Timestamp Error"**  
   - Open **Windows Settings** -> **Time & language** -> **Date & time** -> click **Sync now** (Sync Time).  
   - Retry entering your key.  
   **Verification:** The timestamp error disappears and the key activates.

3. **Clear or Change a Saved License Key**  
   - Press <kbd>Win</kbd> + <kbd>R</kbd>, type `regedit`, and press Enter (click Yes on UAC).  
   - Navigate to `HKEY_CURRENT_USER\Software\Velocity`.  
   - Double-click **LicenseKey**, clear the **Value data** field completely, and click **OK**.  
   **Verification:** Next time Velocity opens, it prompts you for a fresh key.

4. **Paid Key HWID Reset**  
   Paid Velocity keys are HWID-locked with no automatic self-reset button. Open a ticket on the [Velocity Support Panel](https://getvelocity.llc/panel) with a brief explanation (for example: *"I'm requesting a HWID reset due to me recently changing PCs."*).  
   **Verification:** Staff resets your HWID binding so you can activate on your new machine.

### Still not working?
Double-check that your key came strictly from the [official Velocity key system](https://getvelocity.llc/keysystem) and contact support via the [Velocity Support Panel](https://getvelocity.llc/panel).
