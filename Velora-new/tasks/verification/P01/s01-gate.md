# Verifikasi S01 Hero Gate (`T0014`–`T0024`)

Tanggal: **13 Desember 2026**.

## Komponen S01
- `src/components/clone/pages/home/S01-shell.astro` (360vh, sticky 100svh, 450 frame virtual @ 30fps, smoothing 110ms, `dt <= 64ms`, `IntersectionObserver`, auto-hide header saat hero pinned)
- `src/components/clone/pages/home/S01-A.astro` (Scene A: 7 tile platform + 3 metric chips + pill + logo + tagline + scroll hint)
- `src/components/clone/pages/home/S01-B.astro` (Scene B: Promise typography bertahap + pill)
- `src/components/clone/pages/home/S01-C.astro` (Scene C: Tunnel konten 3D 20 panel)
- `src/components/clone/pages/home/S01-D.astro` (Scene D: Simulasi dashboard Kaff OS + chart clip + kursor + ripple)
- `src/components/clone/pages/home/S01-E.astro` (Scene E: 3 kartu metrik + marquee 12 logo)
- `src/components/clone/pages/home/S01-F.astro` (Scene F: Progress 100/100 + checkmark + 46 confetti + CTA akhir)

## Hasil Check & Capture
- `pnpm check` & `pnpm build`: lulus `0 errors`, `0 warnings`, `0 hints`.
- `clone-capture` + `clone-compare` (`p01-s01-gate`):
  - Desktop `1440×1000` (`no-preference`, `y=0`): **PASS** (`0.9846%` diff).
  - Mobile `390×844` (`no-preference`, `y=0`): `3.9182%` diff.
  - Scroll `y=1500` & `y=2500`: tercapture tanpa error; selisih piksel (`9.49%`–`30.2%`) dipengaruhi perbedaan frame smoothing mid-scroll dan belum adanya section bawah `S02`–`S13` di bawah hero.
  - Gap audio hero (`T0022`): UI/synth audio hero belum diimplementasikan (tercatat sesuai `GAP-AUDIO` di `reference-lock.md`).

