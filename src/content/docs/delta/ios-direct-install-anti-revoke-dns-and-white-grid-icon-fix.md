---
title: iOS Direct Install, Anti-Revoke DNS, and White Grid Icon Fix
description: Covers iOS direct installation, Khoindvn Anti-Revoke DNS setup, Local Install, and fixing white grid/stuck app icons.
category: getting-started
appliesTo: All versions (iOS)
verifiedOn: 2026-12-06
---

### Symptom
Delta shows a **white grid icon** and refuses to download on iOS, Direct Install fails in Safari, or Khoindvn shows a white screen.

### Cause
Apple revoked the active enterprise certificate, DNS anti-revoke isn't configured properly, or Safari cached a failed install state.

### Fix
1. **Install Khoindvn Anti-Revoke DNS**  
   - Open the [Khoindvn website](https://khoindvn.io.vn/) in **Safari** (if the page shows a white screen, press and hold the link -> **Copy** -> paste directly into your browser) or use the direct profile: [khoindvn.mobileconfig](https://github.com/dns-khoindvn/oci-auto-vm/releases/download/DNS/khoindvn.mobileconfig).  
   - Tap **Allow** -> go to **Settings -> General -> VPN & Device Management** -> install the profile and ensure the **Anti-Revoke DNS** is selected.  
   **Verification:** Anti-Revoke DNS is active under VPN & Device Management.

2. **Install Delta Directly (or via Local Install)**  
   - Visit the [Delta direct install page](https://delta.bz/) using Safari Private tabs, cellular data, or Chrome Incognito.  
   - *(iOS 27+ Local Install, if available in your region)* Use LocalDevVPN + Open Minis + Developer Mode, then run this command ([Video Guide](https://youtu.be/AXSQ67i1UA8)):  
     ```bash
     wget -qO d 'https://deltaexploits.dev/ios-install' && chmod +x d && ./d
     ```
   **Verification:** Delta downloads and installs onto your home screen.

3. **Fix White Grid Icon / Stuck Download**  
   - Delete the broken white-grid Delta icon.  
   - Turn **Airplane Mode ON** -> open **Settings -> Safari -> Clear History and Website Data** -> turn **Airplane Mode OFF**.  
   - Verify your Anti-Revoke DNS is still enabled (**do NOT delete** the DNS profile), **fully reboot your device**, and reinstall.  
   **Verification:** If the certificate is active, Delta downloads with its normal icon. *(If it still turns white-grid, the certificate is currently revoked—see the [Signing & PC Sideloading guide](/delta/ios-signing-errors-revoked-certs-and-pc-sideloading/).)*

### Still not working?
Follow the [iOS signing errors, revoked certs, and PC sideloading](/delta/ios-signing-errors-revoked-certs-and-pc-sideloading/) guide to sideload reliably with Sideloadly or SideStore.
