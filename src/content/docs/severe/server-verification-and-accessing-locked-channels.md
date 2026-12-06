---
title: Server Verification and Accessing Locked Channels
description: 'Resolves #No Access channel locks by verifying with Double Counter and avoiding alt-account restrictions.'
category: getting-started
appliesTo: All versions
verifiedOn: 2026-12-06
---

### Symptom
Most channels in `discord.gg/severe1` appear as `#No Access`, or Double Counter blocks your verification attempt.

### Cause
You still have the `@unverified` role, attempted to verify on an alternate Discord account, or previously had a terminated/banned account in the server.

### Fix
1. **Verify via Double Counter**  
   - Go to `#verify` in the Severe Discord (`discord.gg/severe1`) and click the green verification button from **Double Counter**.  
   **Verification:** The `@unverified` role is removed and community/support channels unlock.

2. **Avoid Alt Accounts & Termed Account Bans**  
   - Only your **main Discord account** is permitted—alt accounts and ban evasion result in automatic bans.  
   - If your old Discord account was terminated/limited and you need to verify a new main account, **do not** verify directly (it triggers an instant ban); message a **Moderator+** first so they can kick the old account.  
   **Verification:** Staff clears the old account before you verify cleanly.

### Still not working?
Run `/getrole` in `#cmds` if you already verified but still lack buyer channel access, or check if your account received a blacklist role.
