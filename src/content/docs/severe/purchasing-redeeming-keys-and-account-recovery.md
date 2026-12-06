---
title: Purchasing, Redeeming Keys, and Account Recovery
description: Covers Stripe/reseller key redemption on KeyAuth, /relink and /getrole commands, and Severe's strict recovery policy.
category: key-system
appliesTo: All versions
verifiedOn: 2026-12-06
---

### Symptom
You purchased Severe via Stripe or a reseller and haven't received a key by email, need your buyer role, or lost access to your previous Discord account.

### Cause
Severe does **not** email keys automatically after Stripe checkout, and account recovery is strictly tied to KeyAuth `/relink` verification rather than old payment invoices.

### Fix
1. **Redeem a Reseller / Existing Key**  
   - Create an account at the [Severe KeyAuth Panel](https://keyauth.cc/panel/SHELUV_PERKS/v-severe) using your purchased key.  
   - Run `/relink` in `#cmds` to bind the key to your Discord account, then run `/getrole` to claim your buyer role.  
   **Verification:** Your Discord account receives the buyer role and links to your KeyAuth license.

2. **Claim a Direct Stripe Purchase (`#payment`)**  
   - Official tiers (`Basic $9.99` / `Ultimate $19.99`) are purchased via `#payment` in `discord.gg/severe1` (Crypto, CashApp, Apple Pay, Google Pay, Cards).  
   - You will **not** receive an email containing your key—open a `#payment` ticket and provide the **exact email address entered into Stripe** (not your Apple ID), or your **PayPal email / CashApp tag**. *(If Severe is currently down, processing may pause until service resumes.)*  
   **Verification:** Staff processes your ticket and whitelists your purchase.

3. **Account Recovery (`No Relink, No Recover`)**  
   - If you lost access to your Discord account, use `/relink` in `#cmds` with your **username + key** or **linked IP**.  
   - Do **not** open tickets with old invoices expecting a new key—without `/relink`, staff cannot recover accounts.  
   **Verification:** `/relink` restores your license binding.

### Still not working?
If you bought from an authorized `@Reseller` and have key issues, contact that reseller directly. If `/getrole` or `/relink` fails completely, check `#announcements` for bot status before contacting staff.
