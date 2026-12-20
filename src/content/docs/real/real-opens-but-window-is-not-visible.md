---
title: Real Opens but Window Is Not Visible
description: Fixes Real starting or reporting ready in the background without displaying its application window.
category: wont-open
appliesTo: All versions
verifiedOn: 2026-12-01
---

### Symptom
Real starts up, indicates that it is ready, or appears active in the background, but the main application window never shows up on screen.

### Cause
A previous Real session failed to shut down cleanly and remained hung in the background, preventing the new window from rendering.

### Fix
1. **Close All Stuck Real Processes in Task Manager**  
   - Press <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>Esc</kbd> to open **Task Manager**.  
   - Search for `Real`, select every listed Real process, and click **End task** on each one.  
   **Verification:** No `Real` processes remain running in Task Manager.

2. **Relaunch Real**  
   - Open Real from Windows Search or your desktop shortcut and wait a few seconds for the interface to appear.  
   **Verification:** The Real application window renders normally on screen.

### Still not working?
If the window stays hidden, repeat the Task Manager cleanup once more and restart Real. If it continues to stay invisible, take a screenshot of Task Manager and contact Real support.
