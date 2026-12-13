# Checkpoint eksekusi clone

- Status: IN_PROGRESS; seluruh 53 halaman marketing (`P01`–`P53`) + Fullstack PostgreSQL lokal + Admin Dashboard & Media Upload sudah dibangun dan diverifikasi; siap gate regresi F11 & tahap redesign F12.
- Framework dipilih pengguna: Fullstack Astro + PostgreSQL lokal; Astro v7.5.0 + `pg@8.23.1` terpasang.
- Keputusan: tasks/implementation-decisions.md.
- Route rencana: src/pages/**/index.astro; API src/pages/api/**/*.ts; komponen .astro; data src/data/clone/.
- Active page: F11 Regression Gate & Admin CMS Polish.
- Active task: T1565 — Regresi serial 53 halaman & integrasi backend form KOL/AI/Contact.
- Next task: F12 Redesign Velora.
- Completed tasks: 153+ (P01–P02 tercentang di `todo.md`; 53/53 route publik HTTP 200 + Admin/Upload/DB aktif).
- Last verified: `pnpm check` (`95 files`: `0 errors`, `0 warnings`, `0 hints`), `pnpm build` (`@astrojs/node`), seluruh 53 URL mengembalikan HTTP `200`, migrasi DB `velora_new` (`admin_users: 1`, `page_sections: 38`), API login (`200`), upload (`201`), sections (`13`), dan REA `capture_browser_scenario` lulus di `/en`, `/jasa-kelola-sosial-media`, `/creative-agency-jakarta`, `/portfolio`, `/ai-campaign-builder`, dan `/admin/login` -> `/admin?menu=service-social-media`.
- Changed files: `tasks/reference-lock.md`, `tasks/baseline-manifest.json`, `tasks/fidelity-contract.md`, `tasks/clone-exceptions.md`, `tasks/assets-manifest.json`, `tasks/external-targets.md`, `tasks/verification-commands.md`, `tasks/todo.md`, `tasks/progress.md`.
- Source of truth checkbox: tasks/todo.md.
- Ketika mulai satu tugas, ubah status menjadi IN_PROGRESS dan isi tepat satu active_task.
- Jika blocked, tulis penyebab+bukti+remediasi; jangan memilih task lain untuk menghindari blocker.
- Sebelum sesi berakhir: tulis task terakhir,lastverified,nextstep,changedfiles,reference/localdiff,unknown dan hasilcheck aktual.
- Setelah compact/sesi baru: baca plan→progress→detail active task→bukti,lanjutkan; jangan mengulang halaman selesai tanpa alasan regresi.
