---
title: How to Completely Delete Xeno
description: Terminates locked Xeno processes and removes all local AppData and Roaming folders cleanly.
category: other
appliesTo: All versions
verifiedOn: 2026-12-04
---

### Symptom
You want to completely remove Xeno from your PC, or Windows displays `"This action can't be completed"` when trying to delete the Xeno folder.

### Cause
`Xeno.exe` is still running in the background or leftover configuration folders remain in `%localappdata%\Xeno` and `%appdata%\Xeno`.

### Fix
1. **Terminate Any Running Xeno Process**  
   - Open **Command Prompt as administrator** (or press <kbd>Win</kbd> + <kbd>R</kbd>) and run:  
     ```cmd
     taskkill /f /im Xeno.exe
     ```
   **Verification:** `Xeno.exe` is no longer running.

2. **Delete All Xeno AppData Folders**  
   - In **Command Prompt as administrator**, run:  
     ```cmd
     del /f /s /q %localappdata%\Xeno
     rmdir /s /q "%localappdata%\Xeno"
     ```
   - Press <kbd>Win</kbd> + <kbd>R</kbd>, type `%appdata%`, press Enter, and delete the `Xeno` folder if it exists.  
   - Delete your main extracted Xeno folder as well.  
   **Verification:** All Xeno folders and executables are completely removed from your system.

### Still not working?
Restart your PC to release any remaining file locks, then run the `rmdir` command in an administrator Command Prompt again.
