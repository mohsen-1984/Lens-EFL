# D-012 تأکید سازگار با GFM — GFM-Safe Emphasis

- وضعیت — Status: قطعی
- تاریخ — Date: 2026-10-06

**تصمیم.** هر `*` باید طبق قاعدهٔ delimiter-run در CommonMark جفت شود (`C.MRK.04`). کل کلمه را پررنگ کن، نه بخشی چسبیده به نشانه: `**Ali's**`، نه `Ali**'s**`.

**چرا.** GFM, Kelk و markdown-it همه CommonMark‌اند؛ ستارهٔ بی‌جفت به‌صورت نویسهٔ خام دیده می‌شود. نتیجهٔ checker با markdown-it سطربه‌سطر یکی است.
