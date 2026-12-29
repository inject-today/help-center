---
title: Windows Cannot Access Real.exe (Error 0x80070043)
description: Resolves the 0x80070043 access error by restoring Administrator group membership to your active Windows user account.
category: errors
appliesTo: All versions
verifiedOn: 2026-12-01
---

### Symptom
Launching Real produces a Windows **Network Error** popup stating `"Windows cannot access ... Real.exe"` alongside error code `0x80070043`.

### Cause
Your current Windows user account lacks the local Administrator permissions that Real requires to access and execute files from its installation path.

### Fix
1. **Open User Accounts (`netplwiz`)**  
   - Press <kbd>Win</kbd> + <kbd>R</kbd>, type `netplwiz`, and click **OK**.  
   **Verification:** The Windows User Accounts dialog opens.

2. **Edit Your Active User's Group Membership**  
   - Select the Windows user account you actively sign in with, click **Properties**, and switch to the **Group Membership** tab.  
   **Verification:** The Group Membership options (Standard user / Administrator) are visible.

3. **Set Account to Administrator**  
   - Select **Administrator**, click **Apply**, then click **OK**.  
   **Verification:** Your user account shows Administrator group membership.

4. **Sign Out and Relaunch Real**  
   - When Windows prompts you to sign out to apply changes, click **Yes** (or sign out manually and sign back in).  
   - Open Real again and allow it to update or repair if needed.  
   **Verification:** Real opens cleanly without error code `0x80070043`.

### Still not working?
Ensure your antivirus is not locking `Real.exe` or blocking access to its directory, and confirm you selected the exact Windows account you are currently logged into inside `netplwiz`.
