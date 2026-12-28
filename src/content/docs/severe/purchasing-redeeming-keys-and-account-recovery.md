---
title: Purchasing, Redeeming Keys, and Account Recovery
description: Covers key redemption on KeyAuth, /relink and /getrole commands, and Severe's strict recovery policy.
category: key-system
appliesTo: All versions
verifiedOn: 2026-12-06
---

### Symptom
You have an existing Severe key and need to redeem it on KeyAuth, claim your buyer role, or recover access after switching Discord accounts.

### Cause
Severe requires redeeming your key through KeyAuth and binding it to your Discord account with `/relink`, and account recovery is strictly tied to KeyAuth `/relink` verification rather than old invoices.

### Fix
1. **Redeem Your Key on KeyAuth**  
   - Create an account at the [Severe KeyAuth Panel](https://keyauth.cc/panel/SHELUV_PERKS/v-severe) using your key.  
   - Run `/relink` in `#cmds` to bind the key to your Discord account, then run `/getrole` to claim your buyer role.  
   **Verification:** Your Discord account receives the buyer role and links to your KeyAuth license.

2. **Account Recovery (`No Relink, No Recover`)**  
   - If you lost access to your Discord account, use `/relink` in `#cmds` with your **username + key** or **linked IP**.  
   - Do **not** open tickets with old invoices expecting a new key—without `/relink`, staff cannot recover accounts.  
   **Verification:** `/relink` restores your license binding.

### Still not working?
If `/getrole` or `/relink` fails completely, check `#announcements` for bot status before contacting staff.
