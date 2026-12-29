---
title: Antivirus Exclusions, Store Safety, and Support Tickets
description: Protects Severe files from Windows Defender quarantine, warns against fake stores, and outlines proper ticket usage.
category: antivirus
appliesTo: All versions
verifiedOn: 2026-12-06
---

### Symptom
Windows Defender flags or removes Severe files, or you want to verify an official purchase link and open a support ticket properly.

### Cause
External memory tools trigger heuristic false positives in Windows Security, and unauthorized third-party sites often impersonate Severe outside its official ~$10/$20 pricing.

### Fix
1. **Add Folder Exclusion in Windows Security**  
   - Open **Windows Security** -> **Virus & threat protection** -> **Manage settings** -> **Exclusions** -> **Add or remove exclusions**.  
   - Add a **Folder** exclusion for your Severe directory and restore any quarantined files from **Protection history**.  
   **Verification:** Severe stays intact and opens without Defender deleting files.

2. **Verify Official Purchase Sources Only**  
   - Only purchase from `discord.gg/severe1` (`#payment`) or users holding the official `@Reseller` role. Report any unauthorized store selling outside the ~$10 / $20 range to `@Council+`.  
   **Verification:** Your files and key come strictly from official channels.

3. **Open Support Tickets Properly**  
   - State your issue immediately upon opening a ticket (general questions belong in chat, not tickets, and never open tickets for `/getrole` or `/relink` failures).  
   **Verification:** Staff can review your issue immediately without delays.

### Still not working?
Add the product's folder to **Windows Security -> Virus & threat protection -> Exclusions**, then extract a fresh download into it.
