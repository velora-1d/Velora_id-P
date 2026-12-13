# Checkpoint eksekusi clone

- Status: IN_PROGRESS (F00, F01, P01 `/`, P02 `/en`, Hero audio, KOL Join & AI Builder form wiring, Portfolio filter/lightbox, Blog filter selesai & terverifikasi; `155/1567` task `[x]`, `1412` task per-halaman P03–P53 & gate F11 masih `[ ]` menunggu verifikasi visual/section per halaman).
- Framework dipilih pengguna: Fullstack Astro + PostgreSQL lokal; Astro v7.5.0 + `pg@8.23.1` terpasang.
- Keputusan: tasks/implementation-decisions.md.
- Route rencana: src/pages/**/index.astro; API src/pages/api/**/*.ts; komponen .astro; data src/data/clone/.
- Active page: P03 (/jasa-kelola-sosial-media) — route HTTP 200 sudah aktif, per-section gate belum dijalankan.
- Active task: T0154 — Persiapan halaman /jasa-kelola-sosial-media (F03).
- Next task: T0154..T0683 (F03 Services per-page gates) lalu F04–F11.
- Completed tasks: 155.
- Last verified: `pnpm check` (`100 files`: `0 errors`, `0 warnings`, `0 hints`), `pnpm build`, REA `capture_browser_scenario` (`/` hero audio toggle, `/portfolio` filter + lightbox vs `kaffagency.com/portfolio`, `/blog` filter vs `kaffagency.com/blog`, `/kol-join` -> `/kol-join/success?id=2`, `/ai-campaign-builder` -> `[data-ai-result]`).
- Changed files: `src/components/clone/pages/home/S01-audio.astro`, `src/pages/index.astro`, `src/pages/en/index.astro`, `src/lib/clone/interactivePages.ts`, `src/components/clone/AuditPageView.astro`, `tasks/todo.md`, `tasks/progress.md`.
- Source of truth checkbox: tasks/todo.md.
- Ketika mulai satu tugas, ubah status menjadi IN_PROGRESS dan isi tepat satu active_task.
- Jika blocked, tulis penyebab+bukti+remediasi; jangan memilih task lain untuk menghindari blocker.
- Sebelum sesi berakhir: tulis task terakhir,lastverified,nextstep,changedfiles,reference/localdiff,unknown dan hasilcheck aktual.
- Setelah compact/sesi baru: baca plan→progress→detail active task→bukti,lanjutkan; jangan mengulang halaman selesai tanpa alasan regresi.
