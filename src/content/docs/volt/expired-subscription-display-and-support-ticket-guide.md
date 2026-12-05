---
title: Expired Subscription Display and Support Ticket Guide
description: Resolves false expired-subscription errors and outlines how to reach Volt's temporary support server.
category: key-system
appliesTo: All versions
verifiedOn: 2026-12-05
---

### Symptom
Volt falsely displays an expired subscription message even though you have active time, or you need staff assistance for an unresolved account/payment issue.

### Cause
Cached authentication state in the Volt client can desynchronize from the server after subscription extensions or backend maintenance.

### Fix
1. **Refresh Your Session (Expired Subscription Bug)**  
   - Inside Volt, **log out** of your account and **log back in** to force a fresh subscription status check.  
   **Verification:** Your active subscription time updates and execution unlocks.

2. **Open a Support Ticket in Volt's Temporary Support Server**  
   - Go to `#support` (or `#announcements`) in the official Volt Discord and click the **Join** / **Support** button to enter the temporary support server.  
   - An automated troubleshooting assistant will guide you first; click **Talk to staff** if you still need a human agent.  
   - Have these details ready:  
     - Exact **error text**  
     - **Payment ID** (if purchased on `voltbz.net` / `volt.rs`)  
     - Your **account name**  
   *(Note: You are automatically removed from the temporary support server once your ticket closes—simply click **Join** in `#support` again if you need future help.)*  
   **Verification:** Your ticket is opened with all required account details attached.

### Still not working?
Wait for a staff response inside your temporary support ticket rather than opening duplicate requests.
