---
title: ESP, Lock, or LuaVM Not Working and Music Player Fix
description: Resolves non-functional ESP/aim features, stalled LuaVM execution, and SoundCloud music detection issues.
category: other
appliesTo: All versions
verifiedOn: 2026-12-05
---

### Symptom
- Matcha's GUI opens, but ESP, Lock, or Misc features do not work in-game.  
- Matcha's LuaVM / LuaU console refuses to execute scripts.  
- The Music Player fails to detect SoundCloud.

### Cause
Corrupted `.init` configuration files in `C:\matcha\configurations`, stale files in `C:\matcha`, game-specific anti-cheats blocking features, or using a non-Chromium browser for SoundCloud.

### Fix
1. **Fix Non-Working ESP / Lock / Misc Features**  
   - Open `C:\matcha\configurations` and delete all `.init` files inside.  
   - Re-login through the loader and create a new configuration.  
   - Confirm your Roblox client is on the `LIVE` build (see the [Not LIVE channel](/matcha/not-live-channel-unable-to-retrieve-data-and-esp-out-of-place/) guide) and that the game isn't blocking features with a custom anti-cheat.  
   **Verification:** ESP and Lock render and track targets properly.

2. **Fix LuaVM Not Executing**  
   - Delete `C:\matcha` completely and rerun the loader.  
   **Verification:** Lua scripts execute normally in the LuaU console.

3. **Fix Music Player Not Detecting SoundCloud**  
   - Run SoundCloud inside a Chromium-based browser such as [Brave](https://brave.com/), [Ungoogled Chromium](https://ungoogled-software.github.io/ungoogled-chromium-binaries/releases/windows/64bit/), or [Helium](https://github.com/imputnet/helium/releases).  
   **Verification:** Matcha's Music Player detects and displays the active SoundCloud track.

### Still not working?
Test in a standard baseplate game to confirm whether the issue is game-specific, and check `#updates-logs` to ensure Matcha is updated for the current Roblox build.
