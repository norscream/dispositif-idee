# Architecture rules

- Keep contact delivery in the existing Supabase Edge Function; the OVH deployment is static and must never contain mail credentials or a PHP backend.
- Configure contact recipient and sender through server-side CONTACT_EMAIL_TO and CONTACT_EMAIL_FROM variables, with defaults in the function's email configuration module, so administrators can change them without recompiling the website.
- Keep home anchor targets mounted synchronously and reset scrolling only on pathname changes, so hash navigation remains functional beneath the fixed header.
- A contact submission is successful only when the email provider returns a delivery ID without an error; provider acceptance does not guarantee inbox delivery.