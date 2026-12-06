---
title: KeyAuth Errors, Stuck in Authenticating, and HWID Resets
description: Fixes KeyAuth panel login errors, authentication/whitelist hangs, Thumbprint errors, and HWID reset cooldowns.
category: key-system
appliesTo: All versions
verifiedOn: 2026-12-05
---

### Symptom
Matcha closes after `"Authenticating..."`, hangs on `"Checking for whitelist"`, shows a `"Thumbprint"` error, or KeyAuth panel login fails.

### Cause
Your ISP is blocking KeyAuth, Cloudflare WARP is triggering KeyAuth whitelist blocks, 2FA is accidentally filled in on the panel, or your HWID is locked to a previous device.

### Fix
1. **Reset HWID on the KeyAuth Panel**  
   - Open the [Matcha KeyAuth Panel](https://keyauth.cc/panel/jlLwSCRpHGk4cFtbMgZTsggAwaICkjxq/aTu0EHgRuMSZuajMueeHqcd5DOf5jwx1).  
   - Sign in with **username and password only**—leave the 2FA box **blank**. *(If the panel errors, refresh, use Incognito mode, or switch browsers.)*  
   - Go to **HWID Management** and click **Reset HWID** (free on cooldown; to skip cooldown, open `#support-ticket` for a `$2` / `200 Robux` manual reset).  
   **Verification:** Your HWID resets and Matcha authenticates on your current PC.

2. **Fix `"Stuck in Authenticating"` or `"Checking for Whitelist"`**  
   - Use [Windscribe](https://windscribe.com/) or [ProtonVPN](https://protonvpn.com/) instead of Cloudflare WARP (KeyAuth whitelist checks often stall on WARP).  
   - With Windscribe, enable **Split Tunneling** set to **Inclusive** mode and add `app.exe` and `loader`.  
   - Confirm your username and password contain **no special characters**, run `updater.exe` with VPN on, or delete `C:\matcha` and rerun the loader.  
   **Verification:** Authentication completes and Matcha opens.

3. **Thumbprint Error**  
   - Run `updater.exe` (with a VPN if needed), or wait briefly if KeyAuth recently pushed an update.  
   **Verification:** Thumbprint error clears after updating.

### Still not working?
Reinstall Roblox cleanly and confirm Windows Defender isn't blocking `loader.exe` or `app.exe`.
