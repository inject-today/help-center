---
title: Downloading, Installing, and Account Registration
description: Walks through installing prerequisites, purchasing/registering a Volt license key, and launching from volt.rs.
category: getting-started
appliesTo: All versions
verifiedOn: 2026-12-05
---

### Symptom
You are setting up Volt for the first time, need to purchase or redeem a license key, or Volt crashes immediately on first launch.

### Cause
Volt requires Visual C++ and .NET runtimes to initialize, and keys must be registered to an account before injecting into the standard Roblox client.

### Fix
1. **Install Required Runtimes First**  
   - Download and install the [Microsoft Visual C++ Redistributable (Latest)](https://learn.microsoft.com/en-us/cpp/windows/latest-supported-vc-redist) (both `x86` and `x64`, or the [VC++ All-in-One Package](https://techpowerup.com/download/visual-c-redistributable-runtime-package-all-in-one)).  
   - Ensure your [.NET Runtime](https://dotnet.microsoft.com/en-us/download/dotnet/8.0) is installed and up to date, then restart your PC if prompted.  
   **Verification:** Required runtimes are installed without errors.

2. **Obtain a License Key & Download Volt**  
   - Visit the [official Volt website](https://volt.rs/) (previous domain `voltbz.net` redirects here automatically).  
   - To view pricing or authorized resellers, go to the [Volt pricing page](https://volt.rs/pricing), select **Start Now** on your desired plan, and choose **Buy from an authorized reseller** if needed. *(For bulk farmer keys, add balance via the site dashboard dropdown and purchase from the licenses page.)*  
   **Verification:** You have a valid Volt license key and the official installer from `volt.rs`.

3. **Register & Launch**  
   - Extract/install Volt into an excluded folder and launch it.  
   - Click **Create one here** (or use the registration form), enter your username, email, password, and license key.  
   - Launch the official standalone Roblox client (`RobloxPlayerBeta.exe`), attach Volt, and execute your script.  
   **Verification:** Volt authenticates cleanly and attaches to Roblox.

### Still not working?
If Volt fails to connect during registration or download, enable a VPN (see [API migration, connection issues, and VPN fixes](/volt/api-migration-connection-issues-and-vpn-fixes/)).
