---
title: Downloading, Registering Keys, and Required Runtimes
description: Walks through purchasing/redeeming a Serotonin key on serotonin.win/dashboard, linking Discord, and installing required runtimes.
category: getting-started
appliesTo: All versions
verifiedOn: 2026-12-06
---

### Symptom
You are setting up Serotonin for the first time, hitting `"discord link failed"` when linking your account, or encountering missing DLL/runtime errors on launch.

### Cause
Serotonin keys must be redeemed on the official dashboard, Discord accounts can only be linked to a single Serotonin account, and Windows requires Visual C++ and DirectX runtimes to run the external loader.

### Fix
1. **Purchase, Redeem & Download From Official Sources**  
   - Purchase with crypto at [https://serotonin.win/](https://serotonin.win/) (or contact an authorized `@Reseller` in the Serotonin Discord for other payment methods).  
   - Redeem your key, link your Discord account, and download the latest loader from [https://www.serotonin.win/dashboard](https://www.serotonin.win/dashboard). *(Scripting docs are available at [serotonin-docs](https://serotonin-1.gitbook.io/serotonin-docs).)*  
   - **If you see `"discord link failed"`:** Your Discord account is already bound to another Serotonin account (each Discord account can only be linked once).  
   **Verification:** Your key is redeemed on the dashboard and the latest loader is downloaded.

2. **Install Required Runtimes**  
   - Install the Visual C++ Redistributable from Microsoft's official [Latest supported Visual C++ Redistributable downloads](https://learn.microsoft.com/cpp/windows/latest-supported-vc-redist) page (direct installers: [x64](https://aka.ms/vs/17/release/vc_redist.x64.exe) / [x86](https://aka.ms/vs/17/release/vc_redist.x86.exe)).  
   - Install the [DirectX End-User Runtime](https://www.microsoft.com/en-us/download/details.aspx?id=35) *(uncheck Bing Bar during setup)*.  
   - Restart your PC if prompted.  
   **Verification:** Both runtime packages install cleanly.

3. **Exclude the Serotonin Folder**  
   - Add your Serotonin loader folder to **Windows Security -> Virus & threat protection -> Manage settings -> Exclusions** so Windows Defender does not quarantine it.  
   **Verification:** The loader opens cleanly without files disappearing.

### Still not working?
Serotonin does not use a Discord ticket bot—DM developer **`@Auti`** directly in the [Serotonin Discord](https://discord.gg/serotonin) for account or setup assistance.
