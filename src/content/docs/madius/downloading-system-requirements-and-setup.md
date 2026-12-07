---
title: Downloading, System Requirements, and Setup
description: Covers official Madius External downloads, x86-64-v3 CPU and RAM requirements, and Windows Security exclusions.
category: getting-started
appliesTo: All versions
verifiedOn: 2026-12-06
---

### Symptom
You are setting up Madius External for the first time, checking whether your PC is compatible, or looking for the official download and API docs.

### Cause
Madius requires a modern CPU supporting the `x86-64-v3` (or `x86-64-v4`) instruction set and at least 8 GB of RAM, and should only be downloaded from `madius.dev`.

### Fix
1. **Verify Hardware Requirements**  
   - **CPU:** Must support the **`x86-64-v3`** or **`x86-64-v4`** instruction set (check the compatibility readout on [https://madius.dev/](https://madius.dev/)).  
   - **RAM:** **8 GB or more** on Windows 10 / Windows 11.  
   **Verification:** Your system meets the `x86-64-v3` and 8 GB RAM minimums.

2. **Download & Purchase Only From Official Links**  
   - **Official Website:** [https://madius.dev/](https://madius.dev/) *(sole official domain—avoid any mirrors)*  
   - **Installer Download:** [https://madius.dev/api/download/installer](https://madius.dev/api/download/installer)  
   - **Purchase Key:** [https://wyv.gg/product/madius](https://wyv.gg/product/madius)  
   - **Luau API Docs:** [https://madius.dev/docs](https://madius.dev/docs)  
   - **Official Discord:** [https://discord.gg/olemad](https://discord.gg/olemad)  
   **Verification:** You have the official installer from `madius.dev`.

3. **Exclude Folder & Run Installer**  
   - Add your Madius folder to **Windows Security -> Virus & threat protection -> Manage settings -> Exclusions**, then run the installer as administrator.  
   - After updates, re-launch the Updater (or re-download from `madius.dev`).  
   **Verification:** Madius opens and attaches cleanly.

### Still not working?
Install the [Microsoft Visual C++ Redistributable (x64)](https://aka.ms/vs/17/release/vc_redist.x64.exe) if you see missing DLL errors, or open a ticket in [https://discord.gg/olemad](https://discord.gg/olemad).
