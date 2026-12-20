---
title: Common macOS Errors (Error 279, Bad Access, Ports, and Modules)
description: Resolves Opiumware macOS permission, code-signing, port detection, and module download failures.
category: errors
appliesTo: All versions (macOS 10.15+)
verifiedOn: 2026-12-06
---

### Symptom
Opiumware displays `"No Available Ports found"`, `"Error 279"`, `"Bad Access"`, or `"Failed to install modules"` on macOS.

### Cause
macOS Gatekeeper quarantine attributes, missing Local Network permissions, missing Rosetta / Xcode Command Line Tools, or ISP filtering block Opiumware from initializing or downloading modules.

### Fix
1. **Fix `Error 279` (Local Network Permission)**  
   - Open **System Settings -> Privacy & Security -> Local Network** and grant permission to Opiumware / Roblox.  
   **Verification:** `Error 279` clears on next launch.

2. **Fix `Bad Access` (Quarantine & Code Signing)**  
   - Clear macOS quarantine flags and re-sign the app in Terminal using `xattr -cr` and `codesign` on the Opiumware application bundle.  
   **Verification:** Opiumware opens without Gatekeeper/Bad Access crashes.

3. **Fix `Failed to Install Modules`**  
   - Ensure **Rosetta 2** and **Xcode Command Line Tools** (`xcode-select --install`) are installed on macOS.  
   - Enable a VPN such as [Cloudflare 1.1.1.1](https://one.one.one.one/) or [ProtonVPN](https://protonvpn.com/) and retry installation.  
   **Verification:** Modules download and install cleanly.

4. **Fix `No Available Ports Found`**  
   - Ensure Roblox is open and fully loaded before attaching, and close any conflicting instances or background processes using the same port.  
   **Verification:** Opiumware detects the active Roblox client port.

### Still not working?
Check `#troubleshooting` in the Opiumware Discord or relink your account (see [Relinking Discord account](/opiumware/relinking-discord-account-accountjson-authentication-fix/)).
