---
title: Injection Troubleshooting, Timeouts, and Post-Injection Crashes
description: Resolves local auth failures before attach, 20-second timeouts, and Roblox closing after injection using Repair Real and Froststrap.
category: wont-open
appliesTo: All versions
verifiedOn: 2026-12-01
---

### Symptom
Real fails during local authentication prior to attaching, hits a **20-second timeout**, or causes **Roblox to close immediately after injection**.

### Cause
Common triggers include running an unstable Windows Insider build, Windows Defender interfering during file verification, hung background Real processes, network blocks during local auth, damaged Real runtime files, or launching an unsupported Roblox build outside of Froststrap.

### Fix
1. **Verify You Are on a Stable Windows Build**  
   - Open **Windows Settings** -> **Windows Update** -> **Windows Insider Program**.  
   - If your PC is enrolled in an Insider preview channel, return to a stable Windows release—Insider builds alter system internals that Real does not support.  
   **Verification:** Windows is running a standard stable build.

2. **Temporarily Disable Real-Time Protection & Clear Stuck Processes**  
   - Open **Windows Security** -> **Virus & threat protection** -> **Manage settings** and toggle **Real-time protection** to **Off** for this repair. *(Re-enable it after Real opens and injects cleanly.)*  
   - Open **Task Manager** (<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>Esc</kbd>), search for `Real`, and click **End task** on every Real process to clear hung auth/updater sessions.  
   **Verification:** No Real processes are running and Defender won't block the repair.

3. **Connect Cloudflare One Client**  
   - Download and install the latest stable [Cloudflare One Client](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/download/) for Windows.  
   - Select **Private browsing**, keep the mode set to **Traffic and DNS (UDP)**, and press **Connect**.  
   **Verification:** Cloudflare One Client displays **Connected**.

4. **Update & Run Repair Real**  
   - Open Real from Windows Search (do **not** open Roblox yet). If an update starts, keep the window open until it finishes.  
   - Go to **Settings** -> **Behavior** -> click **Repair Real**, and wait a few minutes for repair mode to finish restoring runtime files.  
   **Verification:** Repair Real completes without errors.

5. **Select Supported Froststrap Version & Launch**  
   - In Real, open **Settings** -> **Roblox** -> click the **Roblox version selector**.  
   - In the popup, choose **Supported Real version** and **Froststrap**, then click **Apply version**.  
   - Click **Download Version** and wait until Froststrap appears under installed versions.  
   - Click **Launch** on the Froststrap row and join a Roblox experience.  
   **Verification:** Roblox launches cleanly through Froststrap and loads into a game.

6. **Inject After Roblox Is Fully Loaded**  
   - Once your character is loaded into the game, return to Real and click **Inject**.  
   - Re-enable Windows Defender Real-time protection afterward.  
   **Verification:** Real attaches without timeouts or post-injection crashes.

### Still not working?
If the exact same error persists after completing Repair Real and Froststrap setup, send Real support the exact error message, a screenshot, your account email, and the timestamp when it failed.
