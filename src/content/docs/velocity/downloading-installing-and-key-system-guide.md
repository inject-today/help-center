---
title: Downloading, Installing, and Key System Guide
description: Complete setup guide covering required runtimes, Work.ink download fixes, extraction, and the Velocity key system.
category: getting-started
appliesTo: All versions
verifiedOn: 2026-12-04
---

### Symptom
You are setting up Velocity for the first time, getting stuck on Work.ink ads/redirects, or unable to complete the key system timer.

### Cause
Velocity's download is hosted behind Work.ink (which blocks VPNs, proxies, and ad blockers), and the executor requires specific .NET, Visual C++, WebView2, and DirectX runtimes to run cleanly.

### Fix
1. **Install All Required Dependencies First**  
   Download and install each runtime below, then **restart your PC**:  
   - [.NET 8.0 Desktop Runtime (x64)](https://builds.dotnet.microsoft.com/dotnet/WindowsDesktop/8.0.27/windowsdesktop-runtime-8.0.27-win-x64.exe) (and [.NET 10.0 Desktop Runtime](https://dotnet.microsoft.com/en-us/download/dotnet/10.0))  
   - [.NET Framework 4.8](https://go.microsoft.com/fwlink/?LinkId=2085155)  
   - [Visual C++ Redistributable (x64)](https://aka.ms/vc14/vc_redist.x64.exe) and [(x86)](https://aka.ms/vc14/vc_redist.x86.exe) *(or Microsoft's official [Latest Supported Visual C++ Redistributable](https://learn.microsoft.com/cpp/windows/latest-supported-vc-redist) page)*  
   - [Microsoft Edge WebView2 Runtime](https://go.microsoft.com/fwlink/?linkid=2124701)  
   - [DirectX End-User Runtime](https://download.microsoft.com/download/1/7/1/1718ccc4-6315-4d8e-9543-8e28a4e18c4c/dxwebsetup.exe) *(uncheck **"Install the Bing Bar"** during setup)*  
   **Verification:** All runtimes finish installing and Windows restarts cleanly.

2. **Download Velocity via Work.ink**  
   - Open the official [Download Velocity](https://work.ink/1Yct/velocitydownload/) link (**Velocity's official download goes through `work.ink`**). *(Do **not** use Work.ink bypassers—they will not lead to the real Gofile download.)*  
   - **If Work.ink fails, shows 404, or hides "Go to destination":** Turn **off** all VPNs, proxies, popup blockers, and ad blockers (uBlock Origin, AdBlock). Use Google Chrome (try Incognito if needed), and ignore Opera installer popups—just follow the steps through.  
   - **Video Guide:** [Watch Velocity Work.ink Guide](https://streamable.com/hm95xl?src=player-page-share)  
   **Verification:** You reach the Gofile page and download `net8.0-windows.7z`.

3. **Extract & Install**  
   - Add your Velocity folder to **Windows Security -> Virus & threat protection -> Exclusions**, then extract a fresh download into it.  
   - Extract `net8.0-windows.7z` using [WinRAR](https://www.win-rar.com/start.html?&L=0) or [7-Zip](https://www.7-zip.org/).  
   - **Video Guide:** [Watch Velocity Installation Guide](https://streamable.com/b8h6pz)  
   **Verification:** Velocity extracts into a clean folder without files being deleted.

4. **Complete the Key System**  
   - Visit the [official Velocity key system](https://getvelocity.llc/keysystem).  
   - If the 40-second task timer stalls, switch to **Chrome with no ad-blocker extensions** and **keep the task window open** until the timer completes.  
   - **Video Guides:** [Key System Guide 1](https://streamable.com/iv6ywg) · [Key System Guide 2](https://streamable.com/ivuvwk)  
   **Verification:** You receive a valid key and unlock execution inside Velocity.

### Still not working?
If your key popup does not appear or setup files are missing, verify your Velocity folder exclusions and check the [UI Not Opening](/velocity/ui-not-opening-auto-updater-not-working/) guide. Only trust the [official Velocity website](https://getvelocity.llc/)—sites ending in `.lol` are scams.
