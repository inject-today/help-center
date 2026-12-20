---
title: Downloading, Installing, and Uninstalling Opiumware (macOS)
description: Covers macOS Terminal installation/uninstallation for Opiumware and ARM-64 Silicon vs. free Intel x86 builds.
category: getting-started
appliesTo: All versions (macOS 10.15+)
verifiedOn: 2026-12-06
---

### Symptom
You want to install or uninstall Opiumware on macOS, or need to know whether the free build works on Apple Silicon (M-series) Macs.

### Cause
Opiumware is distributed as a macOS Terminal installer (`opiumwa.re`), with a free Intel x86 build (which runs on Apple Silicon via Rosetta) and a donor/invite-unlocked native ARM-64 Silicon build.

### Fix
1. **Install Opiumware via Terminal**  
   - Official website: [Opiumware website](https://use.opiumware.today/) *(macOS 10.15+ only — Windows is not supported)*.  
   - Open **Terminal** and run:  
     ```bash
     curl -fsSL opiumwa.re | bash
     ```
   - **Alternative installer mirror:**  
     ```bash
     curl -fsSL "https://gitlab.com/norbyv1/opiumware/-/raw/main/inst" | bash
     ```
   **Verification:** Opiumware installs cleanly on your Mac.

2. **Uninstall Opiumware**  
   - Run the official uninstall command in **Terminal**:  
     ```bash
     curl -fsSL del.opiumwa.re | bash
     ```
   **Verification:** Opiumware is removed from your system.

3. **Native ARM-64 Apple Silicon Access (Optional)**  
   - The free Intel x86 build works on M-chip Macs. To unlock the native ARM-64 build (`Silicon Access`), donate `$5 USD` via `#donations` + ticket or reach the required Discord invites.  
   **Verification:** Native Silicon build unlocks in your Discord role channels.

### Still not working?
If module installation fails during setup, see [Common macOS errors (Error 279, Bad Access, ports, and modules)](/opiumware/common-macos-errors-error-279-bad-access-ports-and-modules/).
