---
title: Service Status, LuaVM Limitations, and File System Docs
description: Explains checking Severe's live status, external LuaVM boundaries, and official workspace documentation.
category: other
appliesTo: All versions
verifiedOn: 2026-12-06
---

### Symptom
Lua scripts fail to run at all, cannot modify Severe settings/internals, or you need the official workspace/file-system API reference.

### Cause
Severe's LuaVM does not run while Severe's status is **DOWN**, and because Severe is an external utility, scripts cannot perform internal game calls or modify Severe's own settings.

### Fix
1. **Check Live Service Status First**  
   - Check the `Status` voice channel in `discord.gg/severe1`. If it reads `Status: DOWN`, wait for an update—Lua scripts will **not** execute while Severe is down.  
   **Verification:** `Status` shows online/up before launching.

2. **Use Official External Lua Documentation**  
   - Workspace & file-system reference: [Severe File System Docs](https://v-severe.gitbook.io/landing/reference/core/file-system).  
   - Keep in mind that Severe executes strictly **externally** (no internal hooks, no raycasting unless released, and Lua cannot edit Severe UI settings).  
   **Verification:** Scripts use supported external APIs and offsets.

### Still not working?
Ask Lua API questions in `#luau-questions` (do not ask people to write full game scripts there—use the script request forum instead).
