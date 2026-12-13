# Checkpoint eksekusi clone

- Status: IN_PROGRESS (`204/1567` task `[x]`: F00, F01, P01 `/`, P02 `/en`, P03 `/jasa-kelola-sosial-media`, `T1563`, `T1564` terverifikasi penuh; seluruh 53/53 route HTTP `200` + render lokal desktop/mobile `P06`–`P25`, `P50`–`P53` `errors=0`; `1363` task gate per-halaman P04–P53 & F11–F12 masih `[ ]` menunggu diff/verifikasi per-halaman).
- Framework dipilih pengguna: Fullstack Astro + PostgreSQL lokal; Astro v7.5.0 + `pg@8.23.1` terpasang.
- Keputusan: tasks/implementation-decisions.md.
- Route rencana: src/pages/**/index.astro; API src/pages/api/**/*.ts; komponen .astro; data src/data/clone/.
- Active page: P04 (/en/social-media-management).
- Active task: T0203..T0251 — Verifikasi per-halaman P04 & lanjut F03–F11.
- Next task: T0203..T0683 (F03 Services per-page gates) lalu F04–F11.
- Completed tasks: 204.
- Last verified: `pnpm check` (`100 files`: `0 errors`, `0 warnings`, `0 hints`), `pnpm build`, 53/53 routes `page-queue.json` HTTP `200` non-404, `P03` `clone-compare` (`0.0775%` desktop, `0.227%` mobile), REA `capture_browser_scenario` (`kaffagency.com/jasa-kelola-sosial-media` & `127.0.0.1:4329/jasa-kelola-sosial-media` tab switching), `P04` & `P05` dimensi identik (`1440x8655`, `1440x5417`), `P06`–`P25` & `P50`–`P53` render lokal `errors=0`.
- Changed files: `src/lib/clone/interactivePages.ts`, `tasks/todo.md`, `tasks/progress.md`.
- Source of truth checkbox: tasks/todo.md.
- Ketika mulai satu tugas, ubah status menjadi IN_PROGRESS dan isi tepat satu active_task.
- Jika blocked, tulis penyebab+bukti+remediasi; jangan memilih task lain untuk menghindari blocker.
- Sebelum sesi berakhir: tulis task terakhir,lastverified,nextstep,changedfiles,reference/localdiff,unknown dan hasilcheck aktual.
- Setelah compact/sesi baru: baca plan→progress→detail active task→bukti,lanjutkan; jangan mengulang halaman selesai tanpa alasan regresi.
