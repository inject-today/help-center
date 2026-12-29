---
title: Proper Extraction and Main SirHurt UI Not Launching
description: Resolves launch failures and missing/corrupted bin folders caused by running inside a zip archive or using Windows' built-in extractor.
category: wont-open
appliesTo: All versions
verifiedOn: 2026-12-04
---

### Symptom
`sirhurt v5.exe` or the main SirHurt UI refuses to launch, throws missing-file errors, or opens with broken components.

### Cause
Two common causes trigger this:
1. Running SirHurt directly **inside** WinRAR, 7-Zip, or a compressed `.zip` view instead of extracting the archive first.
2. Using **Windows' default built-in zip extractor**, which can corrupt or skip files inside the `bin` folder.

### Fix
1. **Extract With 7-Zip or WinRAR (Not Windows Default Extractor)**  
   - Download and install [7-Zip](https://www.7-zip.org/) or [WinRAR](https://www.win-rar.com/start.html?&L=0).  
   - Create a dedicated folder on your Desktop (e.g., `SirHurt`).  
   - Right-click the SirHurt archive -> **7-Zip / WinRAR -> Extract files...** and extract **all** files into that Desktop folder.  
   **Verification:** Your Desktop folder contains `sirhurt v5.exe`, the `bin` folder, the bootstrapper, and the legacy UI outside of any `.zip` window.

2. **Launch From the Extracted Folder**  
   - Open the extracted folder in File Explorer and run `sirhurt v5.exe` (or the bootstrapper) directly from there.  
   **Verification:** The main SirHurt UI opens normally.

3. **Fallback — Use the Included Legacy UI**  
   - If the main V5 UI still refuses to launch after a clean 7-Zip/WinRAR extraction, run the **Legacy UI** executable included in the same extracted folder (same functionality with an older interface).  
   **Verification:** The Legacy UI opens and allows script execution.

### Still not working?
Confirm your antivirus did not quarantine the `bin` folder immediately after extraction (see [Antivirus interference and folder exclusions](/sirhurt/antivirus-interference-and-folder-exclusions/)).
