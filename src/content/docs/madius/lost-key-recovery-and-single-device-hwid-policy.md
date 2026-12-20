---
title: Lost Key Recovery and Single-Device HWID Policy
description: Explains retrieving a lost Madius External key via the installer and covers Madius's strict single-HWID binding policy.
category: key-system
appliesTo: All versions
verifiedOn: 2026-12-06
---

### Symptom
You lost or forgot your Madius External license key, or need to understand device/HWID binding rules.

### Cause
Madius External lets you retrieve an active key directly through the installer, while keys remain strictly locked to a single Hardware ID (HWID).

### Fix
1. **Retrieve a Lost Key**  
   - Open the **Madius External installer** and click **Get Key** again to retrieve your lost key.  
   **Verification:** The installer displays your existing license key.

2. **Respect Single-Device HWID Binding**  
   - Per [madius.dev/terms/](https://madius.dev/terms/), licenses are strictly bound to **one user and one HWID**.  
   - Do **not** share your key, attempt multi-device activation, or perform unauthorized HWID resets, as this results in permanent key termination without refund.  
   **Verification:** Your key stays bound solely to your primary machine.

### Still not working?
Open a support ticket in the [official Discord server](https://discord.gg/olemad) with your purchase proof if `Get Key` fails.
