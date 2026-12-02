---
title: Required Dependencies & Pre-Troubleshooting Setup
description: Lists all required Windows runtimes and pre-troubleshooting checks to complete before applying Madium fixes.
category: getting-started
appliesTo: All versions
verifiedOn: 2026-12-01
---

\### Symptom
Madium fails to initialize, hangs during attachment, crashes on startup, or displays missing runtime/WebView errors.

### Cause
Madium depends on several core Microsoft runtime libraries (.NET, Visual C++, WebView2, and DirectX). Missing runtimes, stale Windows sessions, or multiple active Windows user accounts commonly cause injection and startup failures.

### Fix
1. \*\*Complete Pre-Troubleshooting Checks First\*\*  
   - Restart your PC once and test Madium before starting any deeper fixes.  
   - Ensure you do not have multiple active Windows user accounts logged in simultaneously (this commonly breaks injection).  
   - Follow troubleshooting guides carefully in order without skipping steps.  
   \*\*Verification:\*\* Your PC has been freshly restarted under a single active user session.

2. \*\*Install All Required Dependencies\*\*  
   Download and install each of the following Microsoft packages:  
   - [.NET Runtime 8.0\](https://dotnet.microsoft.com/en-us/download/dotnet/8.0/runtime) — Install the \*\*Desktop Apps\*\* (Windows Desktop Runtime) build.  
   - [.NET Framework 4.8\](https://dotnet.microsoft.com/en-us/download/dotnet-framework/net48) — Install the first \*\*Runtime\*\* option.  
   - [Visual C++ Redistributable (x64 & x86)\](https://learn.microsoft.com/en-us/cpp/windows/latest-supported-vc-redist) — Install \*\*both v14 x64 and x86\*\* packages.  
   - [Microsoft Edge WebView2 Runtime\](https://developer.microsoft.com/en-us/microsoft-edge/webview2/) — Select the \*\*Evergreen Standalone Installer (x64)\*\*.  
   - [DirectX End-User Runtime\](https://www.microsoft.com/en-us/download/details.aspx?id=35) — \*\*Uncheck "Install the Bing Bar"\*\* during installation.  
   \*\*Verification:\*\* All five runtime installers finish without errors.

3. \*\*Restart Your Computer\*\*  
   Reboot Windows so all newly installed runtime libraries register cleanly.  
   \*\*Verification:\*\* Windows restarts cleanly and Madium opens without missing DLL or runtime errors.

### Still not working?
If issues persist after installing all dependencies and rebooting, refer to the specific error guide for your symptom or open a ticket in the [Madium Discord Server\](https://discord.gg/olemad).
