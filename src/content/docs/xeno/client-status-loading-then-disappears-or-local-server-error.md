---
title: Client Status "Loading..." Then Disappears or Local Server Error
description: Fixes clients disappearing after "Loading..." and in-game "Make sure Xeno is open" notifications caused by admin privileges, DNS changers, or bad VPNs.
category: wont-open
appliesTo: All versions
verifiedOn: 2026-12-04
---

### Symptom
- In Xeno's Client Manager, a client appears with status `"Loading..."` after clicking Attach and immediately disappears.  
- Or an in-game notification states: `"Make sure Xeno is open otherwise your files will not save"` right after attaching.

### Cause
Roblox is running as Administrator (blocking standard IPC), your ISP or custom DNS is blocking Xeno's endpoints (`x3no.pages.dev` / `pastebin.com`), or a low-quality VPN/unstable connection is blocking local communication on `http://localhost:3110`.

### Fix
1. **Verify Launch Order & Non-Admin Roblox**  
   - Close both Xeno and Roblox completely.  
   - Make sure Roblox is **not** set to run as Administrator (right-click `RobloxPlayerBeta.exe` -> **Properties** -> **Compatibility** -> uncheck **Run this program as an administrator**).  
   - Open **Xeno first**, then open **Roblox**, click **Attach**, and join a game.  
   **Verification:** The client stays listed in Client Manager instead of disappearing.

2. **Check Network, DNS & Endpoint Reachability**  
   - Disable any custom DNS changers you have active.  
   - Confirm you can open [https://x3no.pages.dev/](https://x3no.pages.dev/) and [https://pastebin.com/](https://pastebin.com/) in your browser. If blocked by your ISP, connect with a reliable VPN such as [Cloudflare WARP](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/warp/download-warp/).  
   **Verification:** Both domains load cleanly.

3. **Fix `"Make sure Xeno is open"` / `localhost:3110` Errors**  
   - If you are using a third-party VPN that blocks local loopback traffic, disconnect it (or exclude `localhost:3110`) so the Roblox client can reach Xeno's local server at `http://localhost:3110`.  
   - Ensure your internet connection is stable—very slow or unstable connections cause failures across attaching, serverhopping, and script execution.  
   **Verification:** The in-game notification disappears and files save properly.

### Still not working?
Reinstall Roblox and restart your PC, then test attachment again with a clean Xeno launch.
