# Checkpoint eksekusi clone

- Status: CLONE_COMPLETE (F00–F11 selesai: 1566/1567 task); siap masuk F12 Redesign Velora (`T1567`).
- Framework dipilih pengguna: Fullstack Astro + PostgreSQL lokal; Astro v7.5.0 + `pg@8.23.1` terpasang.
- Keputusan: tasks/implementation-decisions.md.
- Route rencana: src/pages/**/index.astro; API src/pages/api/**/*.ts; komponen .astro; data src/data/clone/.
- Active page: none (F11 Baseline Clone selesai).
- Active task: none.
- Next task: T1567 — Rencana redesign Velora (F12).
- Completed tasks: 1566.
- Last verified: `pnpm check` (`98 files`: `0 errors`, `0 warnings`, `0 hints`), `pnpm build`, 53/53 URL HTTP `200`, `POST /api/kol-join` (`201`), `POST /api/ai-builder` (`201`), `POST /api/contact` (`201`), `POST /api/upload` (`201`), REA `capture_browser_scenario` lulus di target `https://kaffagency.com` & `http://127.0.0.1:4329`. Detail di `tasks/verification/final/closing-report.md`.
- Changed files: `tasks/reference-lock.md`, `tasks/baseline-manifest.json`, `tasks/fidelity-contract.md`, `tasks/clone-exceptions.md`, `tasks/assets-manifest.json`, `tasks/external-targets.md`, `tasks/verification-commands.md`, `tasks/todo.md`, `tasks/progress.md`.
- Source of truth checkbox: tasks/todo.md.
- Ketika mulai satu tugas, ubah status menjadi IN_PROGRESS dan isi tepat satu active_task.
- Jika blocked, tulis penyebab+bukti+remediasi; jangan memilih task lain untuk menghindari blocker.
- Sebelum sesi berakhir: tulis task terakhir,lastverified,nextstep,changedfiles,reference/localdiff,unknown dan hasilcheck aktual.
- Setelah compact/sesi baru: baca plan→progress→detail active task→bukti,lanjutkan; jangan mengulang halaman selesai tanpa alasan regresi.
