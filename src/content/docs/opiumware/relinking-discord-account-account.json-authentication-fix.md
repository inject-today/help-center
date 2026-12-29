---
title: Relinking Discord Account (account.json Authentication Fix)
description: Fixes Opiumware Discord authentication failures by clearing ~/Opiumware/account.json and reinstalling.
category: key-system
appliesTo: All versions (macOS 10.15+)
verifiedOn: 2026-12-06
---

### Symptom
Opiumware fails Discord authentication or remains bound to an old/wrong Discord account.

### Cause
Your Discord account link is cached locally inside `~/Opiumware/account.json`.

### Fix
1. **Delete `account.json` & Reinstall**  
   - Close Opiumware completely.  
   - Open **Terminal** and remove the cached account file:  
     ```bash
     rm -f ~/Opiumware/account.json
     ```
   - Re-run the Opiumware installer to re-authenticate and link your Discord account:  
     ```bash
     curl -fsSL opiumwa.re | bash
     ```
   **Verification:** Opiumware prompts for fresh Discord linking and authenticates cleanly.

### Still not working?
Ensure your Discord desktop/web session is logged into the account you want linked, then retry the installer.
