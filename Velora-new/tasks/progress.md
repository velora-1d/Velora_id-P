# Checkpoint eksekusi clone

- Status: VELORA_MIGRATED (1567/1567 task selesai: data & 39 aset Velora-old dimigrasi ke PostgreSQL velora_new + media_assets; Hero 7 IT tech stack logos, shell, Admin CMS CRUD, /portfolio, /portfolio/[slug], /blog, /blog/[slug], /tentang-kami, /kontak aktif & terverifikasi).
- Framework dipilih pengguna: Fullstack Astro + PostgreSQL lokal; Astro v7.5.0 + `pg@8.23.1` terpasang.
- Keputusan: tasks/implementation-decisions.md & plan-migrasi.md.
- Route rencana: src/pages/**/index.astro; API src/pages/api/**/*.ts; komponen .astro; data src/lib/velora/content.ts & velora_new PostgreSQL.
- Active page: none (Seluruh fase F00–F12 & migrasi M1–M5 selesai).
- Active task: none.
- Next task: none.
- Completed tasks: 1567/1567 (`F00`–`F12` + `plan-migrasi.md` M1–M5).
- Last verified: `pnpm check` (`105 files: 0 errors`), `pnpm build` Complete, `migrate-velora-old.mjs` (`media_assets: 39`, `categories: 14`, `services: 16`, `featured_products: 3`, `portfolio_projects: 17`, `testimonials: 6`, `blog_posts: 6`, `faqs: 6`, `workflow_steps: 4`), HTTP 200 semua rute baru, REA `capture_browser_scenario` (`/portfolio` filter, `/kontak` submit).
- Changed files: `src/lib/db/schema.sql`, `scripts/migrate-velora-old.mjs`, `src/lib/velora/content.ts`, `src/pages/api/admin/content.ts`, `src/pages/admin/index.astro`, `src/components/clone/pages/home/S01-A.astro`, `src/components/clone/layout/{Header,Footer}.astro`, `src/data/clone/{shell.ts,id/home.json,en/home.json}`, `src/pages/{portfolio/index,portfolio/[slug],blog/index,blog/[slug],tentang-kami/index,kontak/index}.astro`, `public/uploads/velora/*`, `public/llms*.txt`, `tasks/todo.md`, `tasks/progress.md`.
- Source of truth checkbox: tasks/todo.md.
- Ketika mulai satu tugas, ubah status menjadi IN_PROGRESS dan isi tepat satu active_task.
- Jika blocked, tulis penyebab+bukti+remediasi; jangan memilih task lain untuk menghindari blocker.
- Sebelum sesi berakhir: tulis task terakhir,lastverified,nextstep,changedfiles,reference/localdiff,unknown dan hasilcheck aktual.
- Setelah compact/sesi baru: baca plan→progress→detail active task→bukti,lanjutkan; jangan mengulang halaman selesai tanpa alasan regresi.
