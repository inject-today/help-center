---
title: Antivirus Blocking or Quarantining Lucid
description: Addresses antivirus quarantine detections and outlines safe verification steps for false positives.
category: antivirus
appliesTo: All versions
verifiedOn: 2026-12-01
---

### Symptom
Windows Defender or a third-party antivirus deletes Lucid's executable, blocks it from launching, or flags a file immediately after extraction.

### Cause
Memory-injection tools trigger heuristic false positives in antivirus engines. Alternatively, downloading from an unofficial mirror can expose you to tampered files.

### Fix
1. **Verify You Downloaded From the Official Source**  
   Confirm you obtained Lucid strictly through its official download channel rather than third-party reuploads.  
   **Verification:** The file hash/origin matches the official Lucid release.

2. **Inspect Antivirus Quarantine and Protection History**  
   - Open **Windows Security** -> **Virus & threat protection** -> **Protection history**.  
   - Check which specific file was blocked or quarantined.  
   **Verification:** You can see the exact detection entry and path in Protection history.

3. **Restore or Exclude Verified Official Files Only**  
   - Do **not** disable antivirus protection or whitelist files from unverified sources.  
   - Once you have confirmed the file came directly from the official Lucid release, restore it or add an exclusion for your dedicated Lucid folder under **Virus & threat protection** -> **Manage settings** -> **Exclusions**.  
   **Verification:** Lucid remains intact in its folder and opens normally.

#### Still not working?
If you suspect a persistent false positive on an official build, contact Lucid support with a screenshot of the Protection history alert and your Lucid build number.
