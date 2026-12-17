---
title: License Verification and HWID Reset
description: Walks through verifying your Matrix Hub license key and resetting your HWID via Discord or web fallback.
category: key-system
appliesTo: All versions
verifiedOn: 2026-12-06
---

### Symptom
You need to bind an email to your Matrix Hub license key or reset your hardware ID (HWID) after changing PCs.

### Cause
Matrix Hub requires your license key to be verified with an email address before HWID resets can be processed, and the Discord bot occasionally experiences downtime.

### Fix
1. **Verify Your License**  
   - In `#verify-license` on the Matrix Hub Discord, click **Verify License**, enter your **license key** and a **valid email address** (this email is required for HWID resets), and click **Submit**.  
   - **If the Discord bot is down:** Use the official web fallback at [https://matrixhub.xyz/verify.html](https://matrixhub.xyz/verify.html).  
   **Verification:** Your license key is bound to your email address.

2. **Reset Your HWID**  
   - In `#reset-hwid` on Discord, enter your **license key**, enter your **verified email**, and confirm your email again.  
   - **If the Discord bot is down:** Use the official web fallback at [https://matrixhub.xyz/reset.html](https://matrixhub.xyz/reset.html).  
   **Verification:** Your HWID clears so you can log in on your current device.

### Still not working?
Ensure you are entering the exact email used during verification. For unauthorized reseller or payment issues, open a ticket in `#ticket-support`.
