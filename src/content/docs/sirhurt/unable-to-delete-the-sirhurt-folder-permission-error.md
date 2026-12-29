---
title: Unable to Delete the SirHurt Folder (Permission Error)
description: Removes locked SirHurt DLL/runtime files using an elevated Command Prompt when Windows denies folder deletion.
category: other
appliesTo: All versions
verifiedOn: 2026-12-04
---

### Symptom
Attempting to delete your SirHurt folder fails with a Windows error stating that you require permission from your user account to delete the folder or specific files inside it.

### Cause
One or more files inside the SirHurt directory (such as `sirhurt.dll`) have locked handles or restricted permissions that block standard File Explorer deletion.

### Fix
1. **Identify Which Files Are Locked**  
   - Open the SirHurt folder, select the files inside, and delete them.  
   - Most files will delete normally; note the exact filenames of any files that trigger the permission error (for example, `sirhurt.dll`).  
   **Verification:** You have the exact name of every file that refused to delete.

2. **Delete Locked Files via Administrator Command Prompt**  
   - Copy the full folder path of your SirHurt directory from the File Explorer address bar.  
   - Open the Start menu, search for `cmd`, right-click **Command Prompt**, and choose **Run as administrator**.  
   - Type `cd ` followed by your pasted folder path (in quotes if it contains spaces) and press **Enter**:  
     ```cmd
     cd "C:\Users\YourName\Desktop\SirHurt"
     ```
   - For each locked file, run `del` followed by the filename (for example):  
     ```cmd
     del sirhurt.dll
     ```
   **Verification:** Command Prompt deletes the locked file(s) without permission errors.

3. **Delete the Empty SirHurt Folder**  
   - Once all locked files are removed via Command Prompt, delete the remaining SirHurt folder from your Desktop normally.  
   **Verification:** The SirHurt folder is completely removed.

### Still not working?
Close any active `RobloxPlayerBeta.exe` or SirHurt processes in Task Manager (<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>Esc</kbd>) or reboot Windows first so no active process holds a file lock on the DLL.
