---
title: Cannot Type in Script Editor
description: Resolves an input bug in Isaeva where typing inside the script editor does not register text.
category: other
appliesTo: All versions
verifiedOn: 2026-12-05
---

### Symptom
You can open Isaeva, but clicking inside the script editor fails to register keystrokes or lets you interact without typing Lua code properly.

### Cause
Windows Defender, third-party antivirus software, or Windows Smart App Control is interfering with Isaeva's editor/WebView components, or Isaeva's local files need repair.

### Fix
1. **Exclude the Isaeva Folder and Turn Off Smart App Control**  
   - Add your Isaeva folder to **Windows Security -> Virus & threat protection -> Exclusions**, then extract a fresh download into it.  
   - Open **Windows Security** -> **App & browser control** -> **Smart App Control settings** and set it to **Off**.

   :::caution
   Once Smart App Control is off, many versions of Windows 11 won't let you turn it back on without a reset.
   :::

   **Verification:** Neither Defender nor Smart App Control is blocking Isaeva's UI components.

2. **Run Repair Files in Isaeva Settings**  
   - Open Isaeva -> **Settings** -> click **Repair files**.  
   **Verification:** Repair completes and refreshes editor files.

3. **Restart & Repair Again (If Still Broken)**  
   - If typing still fails, **restart your PC**, reopen Isaeva, and run **Repair files** in Isaeva Settings one more time.  
   **Verification:** You can type and paste Lua scripts normally inside the editor.

### Still not working?
Install/repair all required runtimes (see [Missing runtimes and antivirus exclusions](/isaeva/missing-runtimes-and-antivirus-exclusions/)) or open a ticket in `#tickets` with a screenshot/video.
