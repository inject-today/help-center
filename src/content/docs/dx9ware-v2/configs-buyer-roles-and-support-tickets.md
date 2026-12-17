---
title: Configs, Buyer Roles, and Support Tickets
description: Explains importing/auto-loading DX9WARE configs, restoring missing Discord buyer roles, and opening tickets.
category: other
appliesTo: All versions
verifiedOn: 2026-12-06
---

### Symptom
You want to import or auto-load a `.cfg` / config folder, lost your buyer/donator role in Discord, or need to open a support ticket.

### Cause
Configs must be placed in `%appdata%\dx9ware\Config` (or `AutoLoad` for startup), and Discord roles sync through your Cult of Intellect dashboard account.

### Fix
1. **Import & Auto-Load Configs**  
   - Download the config and extract it (using WinRAR/7-Zip) into `%appdata%\dx9ware\Config`.  
   - Inside DX9WARE (`F1`), go to **Setting -> Configs**, select your config, and click **Load Config**.  
   - To **auto-load** a config on startup, drag its folder from `%appdata%\dx9ware\Config` into `%appdata%\dx9ware\AutoLoad`.  
   **Verification:** Your config appears in the Configs tab and loads cleanly.

2. **Restore Missing Buyer / Donator Roles**  
   - Sign into [dashboard.cultofintellect.com](https://dashboard.cultofintellect.com/) (sign out and back in if already logged in).  
   - Go to the [Account tab](https://dashboard.cultofintellect.com/account), click **Connect Discord**, and log in.  
   - Run `/roles` in the Cult of Intellect Discord.  
   **Verification:** Your buyer/donator roles are restored.

3. **Open a Support Ticket**  
   - Verify in the Cult of Intellect Discord and run `/ticket create` in `#bot`.  
   **Verification:** A private support ticket opens for staff review.

### Still not working?
Check [https://docs.cultofintellect.com/DX9WARE/FAQ/errors/](https://docs.cultofintellect.com/DX9WARE/FAQ/errors/) for additional error codes before submitting a ticket.
