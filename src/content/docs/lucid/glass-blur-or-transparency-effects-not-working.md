---
title: Glass, Blur, or Transparency Effects Not Working
description: Enables Windows visual transparency and GPU performance settings required for Lucid's blur and glass UI effects.
category: other
appliesTo: All versions
verifiedOn: 2026-12-01
---

### Symptom
Lucid's interface renders as a flat or opaque window instead of showing its glass/blur transparency effects.

### Cause
Windows disables desktop composition blur when **Transparency effects** are turned off, **Energy Saver** mode is active, or Windows assigns Lucid to an integrated/low-power GPU profile.

### Fix
1. **Enable Windows Transparency Effects**  
   - Open **Windows Settings** -> **Personalisation** -> **Colours**.  
   - Toggle **Transparency effects** to **On**.  
   **Verification:** Windows taskbar and system panels display acrylic/blur effects.

2. **Disable Energy Saver**  
   - Open **Windows Settings** -> **System** -> **Power & battery**.  
   - Ensure **Energy saver** is turned **Off** (it disables desktop transparency to save power).  
   **Verification:** Energy saver is disabled.

3. **Set Lucid to High Performance in Graphics Settings**  
   - Open **Windows Settings** -> **System** -> **Display** -> **Graphics**.  
   - Click **Browse** (or "Add desktop app"), select the Lucid executable, click **Options**, and choose **High performance** -> **Save**.  
   **Verification:** Lucid appears in Graphics settings set to "High performance."

4. **Restart Lucid and Your PC**  
   - Close Lucid completely (or reboot your computer) and relaunch it.  
   **Verification:** Lucid's glass/blur transparency renders properly.

### Still not working?
Verify your GPU drivers are up to date and that no third-party performance optimizer or stripped Windows theme service has disabled DWM (Desktop Window Manager) composition.
