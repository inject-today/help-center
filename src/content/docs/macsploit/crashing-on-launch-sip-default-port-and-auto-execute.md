---
title: Crashing on Launch (SIP), Default Port, and Auto-Execute
description: Resolves macOS crashes by checking System Integrity Protection (SIP) and covers default port 5553 and Auto-Execute.
category: crashes
appliesTo: All versions (macOS)
verifiedOn: 2026-12-06
---

### Symptom
MacSploit crashes when launching or injecting on macOS, or you need the default execution port and auto-execute folder path.

### Cause
MacSploit requires macOS **System Integrity Protection (SIP)** to be enabled to avoid crashes, and uses specific port/folder conventions.

### Fix
1. **Verify System Integrity Protection (SIP) Is Enabled**  
   - If MacSploit is crashing, open **Terminal** and run `csrutil status` to confirm **System Integrity Protection status: enabled**.  
   - Re-enable SIP in macOS Recovery (`csrutil enable`) if it was previously disabled.  
   **Verification:** SIP is enabled and MacSploit runs without crashing.

2. **Default Port & Auto-Execute Path**  
   - **Default Execution Port:** `5553`  
   - **Auto-Execute Folder:** `~/Documents/Macsploit Automatic Execution`  
   **Verification:** Scripts placed in `Macsploit Automatic Execution` run automatically on attach.

### Still not working?
Re-run the Main Branch installer in Terminal to pull the latest patched build:

```bash
curl -s "https://api.macsploit.dev/main/install.sh" | bash </dev/tty
```
