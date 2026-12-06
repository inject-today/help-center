---
title: Sharing and Installing Shared Scripts (.rbxs)
description: Explains how to import, verify permission badges, and share encrypted .rbxs scripts in Matrix Hub.
category: other
appliesTo: All versions
verifiedOn: 2026-12-06
---

### Symptom
You want to install a `.rbxs` script from `#scripts` or share your own `.lua` script, or an imported script refuses to open.

### Cause
Matrix Hub wraps shared scripts in signed, encrypted `.rbxs` files—if a file is modified after signing, it will refuse to load.

### Fix
1. **Install a Shared Script (`.rbxs`)**  
   - Download the `.rbxs` file from `#scripts` in Discord.  
   - Inside Matrix Hub, go to **Home -> Current Place -> Import shared script** and select the `.rbxs` file.  
   - Review the permission badges on the card (`Remotes`, `Game code`, `Writes`, `Movement`, `Input`, `Silent/Aim/Trigger/ESP`, or no badges = read-only), then click **Install**.  
   - Select the script under **Select Place** (its name ends with `(shared)`).  
   **Verification:** The shared script loads and executes in the target place.

2. **Share Your Own Script**  
   - Use **Share a script** in Discord, upload a single `.lua` file (no `require`, max `256 KB`), add a short description, and list `*` or up to 25 PlaceIds.  
   **Verification:** The bot generates a signed `.rbxs` keeping your source private.

### Still not working?
Re-download the `.rbxs` file directly from `#scripts`—any manual edits to a signed `.rbxs` file invalidate its signature and prevent it from opening.
