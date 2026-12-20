---
title: Downloading, Registering, and Required Runtimes
description: Covers Matcha installation, KeyAuth registration rules, official links, and required VC++ / DirectX dependencies.
category: getting-started
appliesTo: All versions
verifiedOn: 2026-12-05
---

### Symptom
You are setting up Matcha for the first time, need to register a KeyAuth account, or want to verify official links and dependencies.

### Cause
Matcha requires Visual C++ and DirectX runtimes to render its overlay, and KeyAuth enforces strict registration rules regarding special characters, 2FA, and VPNs.

### Fix
1. **Install Required Runtimes First**  
   Download and install all three packages before opening Matcha:  
   - [Microsoft Visual C++ Redistributable (x86)](https://aka.ms/vs/17/release/vc_redist.x86.exe)  
   - [Microsoft Visual C++ Redistributable (x64)](https://aka.ms/vs/17/release/vc_redist.x64.exe)  
   - [DirectX End-User Runtime](https://download.microsoft.com/download/1/7/1/1718ccc4-6315-4d8e-9543-8e28a4e18c4c/dxwebsetup.exe) *(uncheck **"Install the Bing Bar"** during setup)*  
   **Verification:** All three runtimes finish installing cleanly.

2. **Download & Extract Matcha**  
   - Official website: [Matcha website](https://matcha-latte.win/) · Official docs: [Matcha docs](https://huoadf.github.io/matcha-docs/)  
   - Download Matcha from `#download` ([Pixeldrain](https://pixeldrain.com/u/qv2aRU5p)), extract all files into a dedicated folder (e.g., `C:\matcha`), and launch the loader from the extracted folder.  
   **Verification:** Matcha files are extracted outside of any `.zip` archive.

3. **Register Safely in the Loader**  
   - **Do NOT use special characters** (symbols/punctuation) in your username or password.  
   - **Do NOT enable 2FA** in KeyAuth.  
   - **Do NOT sign up using Cloudflare WARP**, as KeyAuth automatically bans accounts created through it.  
   - Save your login details securely—losing your credentials is **not** covered by Matcha or KeyAuth support.  
   **Verification:** Your account registers cleanly and logs into Matcha.

### Still not working?
Press <kbd>Insert</kbd> in-game to toggle the UI (customizable under **Options -> Menu Key**). If the UI fails to render, see [UI not showing, D3DCOMPILER_43.dll, and Visual Engine errors](/matcha/ui-not-showing-d3dcompiler_43dll-and-visual-engine-errors/).
