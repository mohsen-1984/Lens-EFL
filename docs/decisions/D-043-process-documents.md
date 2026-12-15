# D-043 سندهای روند کار، مثل Kelk — Process Documents, as in Kelk

- وضعیت — Status: قطعی
- تاریخ — Date: 2026-12-15
- جایگزین — Supersedes: جای سندها در D-035؛ بندهای «زبان» و «TODO» در D-036

**زمینه.** Kelk سندهای روند کارش را بازچید (Kelk 0014): قاعده‌های همه در `CONTRIBUTING.md`، برنامه در `docs/ROADMAP.md`، کارهای باز در `docs/BACKLOG.md` و تصمیم‌ها در `docs/decisions/`. مالک خواست Lens هم همین‌طور باشد. `TODO.md` یک جدول بود که برنامهٔ نسخه‌ها و کارهای باز را با هم داشت، و `DECISIONS.md` به 529 سطر رسیده بود.

**تصمیم.**
- `CONTRIBUTING.md` (انگلیسی) قاعده‌های کار برای همه است؛ `CLAUDE.md` فقط افزوده‌های دستیار را دارد.
- `docs/ROADMAP.md` نسخه‌های برنامه‌ریزی‌شده به ترتیب، با محتوا و تصمیم‌های گرفته‌شدهٔ هر کدام؛ `docs/BACKLOG.md` کارهای بازِ بی‌نسخه به ترتیب اولویت. هر دو فارسی‌اند و جای `TODO.md` را می‌گیرند.
- `docs/decisions/` یک پرونده برای هر تصمیم، با همان شناسه‌های `D-xxx`؛ پرونده‌های تازه به شکل MADR. جای `DECISIONS.md` را می‌گیرد.
- `CHANGELOG.md` به شکل [Keep a Changelog 1.1.0](https://keepachangelog.com/en/1.1.0/) با بخش `[Unreleased]`؛ متنش فارسی می‌ماند.
- شاخه‌ها و عنوان PRها به شکل [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/) (`feat(site): …`)، بی شمارهٔ نسخه در عنوان؛ PRهای یک نسخه milestone آن نسخه را می‌گیرند. هر PR قالب `.github/pull_request_template.md` را پر می‌کند.
- زبان: README، CHANGELOG، ROADMAP، BACKLOG و تصمیم‌ها فارسی؛ CONTRIBUTING، CLAUDE، RELEASING، README پوشه‌ها، کد و پیام‌های commit انگلیسی.

**پیامدها.** شناسه‌های `D-xxx` در کد و داده همان می‌مانند. پیوندها به `DECISIONS.md` و `TODO.md` به جای تازه رفتند؛ `tools/check-version.js` بخش `[Unreleased]` را نادیده می‌گیرد.
