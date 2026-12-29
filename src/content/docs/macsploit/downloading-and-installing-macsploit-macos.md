---
title: Downloading and Installing MacSploit (macOS)
description: Covers installing MacSploit via macOS Terminal (Main, User, and Old UI branches) and activating after the 4-day trial.
category: getting-started
appliesTo: All versions (macOS)
verifiedOn: 2026-12-06
---

### Symptom
You want to install MacSploit on macOS, need a non-admin install option, or need to activate after the free trial.

### Cause
MacSploit distributes its installer via macOS `curl` scripts (with auto-updates included on the Main branch) and offers a 4-day free trial before requiring a key.

### Fix
1. **Install via macOS Terminal**  
   - Official website: [Raptor Development](https://raptor.fun/) · GitHub: [nexus42dev/macsploit](https://github.com/nexus42dev/macsploit)  
   - **Main Branch (Recommended, includes auto-updater):**  
     ```bash
     cd ~/ && curl -s "https://api.macsploit.dev/main/install.sh" | bash </dev/tty
     ```
   - **User Branch (Non-admin Macs):**  
     ```bash
     cd ~/ && curl -s "https://api.macsploit.dev/user/install.sh" | bash </dev/tty
     ```
   - **Old UI Branch:**  
     ```bash
     cd ~/ && curl -s "https://api.macsploit.dev/main/oldui.sh" | bash
     ```
   **Verification:** MacSploit installs cleanly and opens on macOS.

2. **Trial & License Activation**  
   - MacSploit includes a **4-day free trial**; after the trial expires, purchase and enter a license key from official Raptor Development channels.  
   **Verification:** MacSploit authenticates and attaches to Roblox.

### Still not working?
If MacSploit crashes on launch or injection, see [Crashing on launch (SIP), default port, and auto-execute](/macsploit/crashing-on-launch-sip-default-port-and-auto-execute/).
