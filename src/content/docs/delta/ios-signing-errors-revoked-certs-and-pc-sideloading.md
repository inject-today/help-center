---
title: iOS Signing Errors, Revoked Certs, and PC Sideloading
description: Resolves iOS crashes on open, "Integrity cannot be verified", KSign/ESign errors, blacklists, and PC sideloading via Sideloadly/SideStore.
category: errors
appliesTo: All versions (iOS)
verifiedOn: 2026-12-06
---

### Symptom
Delta crashes immediately upon opening on iOS, shows `"Integrity cannot be verified"`, KSign gets stuck on `ready` / `unable to install`, or ESign fails with `"Can't Connect to 127.0.0.1"`.

### Cause
Free enterprise certificates expire or get revoked/blacklisted by Apple (note: KSign and ESign share the same certificates; free Apple IDs last 7 days, paid developer certs last 1 year).

### Fix
1. **Back Up Your iOS Scripts Before Updating/Reinstalling**  
   - Open the **Files** app -> **Browse -> On My iPhone -> Delta -> Delta** -> copy your `Scripts` folder into `Downloads` before deleting old Delta, then paste & Replace after reinstalling.  
   **Verification:** Your saved scripts are preserved safely.

2. **Fix KSign / ESign / Feather Signer Errors**  
   - **KSign stuck on `ready` / `unable to install`:** Open KSign **Settings -> Installation / Server & SSL** -> toggle between `Semi Local` and `Fully Local` -> press **Suspend** -> re-sign and install.  
   - **`"error"` message on KSign / Feather:** Delete the existing Delta app from your home screen first, then re-sign and install the IPA (see the [Delta iOS installation docs](https://docs.deltaexploits.gg/installation/ios?topic=installation)).  
   - **ESign `"Can't Connect to 127.0.0.1"`:** Open ESign **Settings -> IPA Install Server** and switch to one of the 2 **Backup Servers** (check ping), or switch Wi-Fi / enable a VPN / switch to KSign.  
   **Verification:** The IPA signs and installs cleanly.

3. **If All Certs Are Revoked or Your Device Is Blacklisted**  
   - **PC Sideloading (Reliable):** Install [iTunes](https://www.apple.com/ca/itunes/) (Windows), then sideload the Delta IPA via [Sideloadly](https://sideloadly.io/) or [SideStore](https://sidestore.io/) (refresh every 7 days on a free Apple ID).  
   - **Private Certificate:** Purchase a 1-year private cert from [muacert.com](https://muacert.com/) (~$4/yr).

     :::caution
     Apple can revoke certificates bought from third-party sellers, usually without a refund.
     :::

   - **Blacklist Cache Removal (Advanced):** [Lara](https://github.com/rooootdev/lara) (iOS 17.0-26.0.x, excluding M5 & A19) or [Omega](https://github.com/jailbreakdotparty/Omega) (PC required), or factory reset without restoring a normal backup.  
   **Verification:** Delta launches without `"Integrity cannot be verified"` or instant crashes.

### Still not working?
Wait for the next Direct Install certificate refresh announced in the Delta Discord if you do not have access to a PC.
