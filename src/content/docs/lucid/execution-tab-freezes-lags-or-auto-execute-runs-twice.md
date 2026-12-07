---
title: Execution Tab Freezes, Lags, or Auto-Execute Runs Twice
description: Resolves UI freezing on large script workspaces and duplicate auto-execute runs by updating Lucid to recent builds.
category: crashes
appliesTo: Builds prior to 1.0.3 build 18 / build 20
verifiedOn: 2026-12-01
---

### Symptom
- The Execution tab freezes or lags severely on initial load, especially when holding many script files or using streamed decompilation.  
- Scripts placed in the auto-execute folder run twice upon injection.

### Cause
Earlier Lucid releases contained UI loading bottlenecks under heavy workspace/decompiler workloads (resolved in **1.0.3 build 18+**) and a double-dispatch bug in the auto-execute handler (resolved in **build 20+**).

### Fix
1. **Check Your Current Lucid Build**  
   Look at the version/build number displayed in the Lucid interface or settings.  
   **Verification:** You know whether your build is older than `1.0.3 build 18` or `build 20`.

2. **Update to the Latest Lucid Release**  
   - Download the newest Lucid package from the official source.  
   - Update to at least **Lucid 1.0.3 build 18** to eliminate Execution tab freezes/lag, or **build 20 or newer** to fix auto-execute scripts firing twice.  
   **Verification:** Lucid launches on build 20+ with smooth Execution tab loading and single-run auto-execution.

### Still not working?
If lag persists on build 20+, move unused scripts out of your workspace/autoexec directories to reduce initial file indexing, and submit logs from `%localappdata%\Lucid\Logs\Interface` in a support ticket.
