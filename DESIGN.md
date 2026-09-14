---
name: Velora ID
description: Studio Rekayasa Perangkat Lunak & Sistem Digital Profesional
colors:
  primary: "#2563eb"
  primary-hover: "#1d4ed8"
  primary-deep: "#1e40af"
  primary-light: "#60a5fa"
  secondary: "#0284c7"
  accent: "#0ea5e9"
  accent-light: "#38bdf8"
  bg-void: "#070c18"
  bg-navy: "#0b132b"
  bg-surface: "#0f172a"
  bg-card: "#111827"
  text-heading: "#f8fafc"
  text-body: "#94a3b8"
  text-muted: "#64748b"
  border-subtle: "rgba(255, 255, 255, 0.08)"
  border-highlight: "rgba(59, 130, 246, 0.4)"
typography:
  display:
    fontFamily: "var(--font-sans), 'Plus Jakarta Sans', Inter, sans-serif"
    fontSize: "clamp(2.5rem, 5vw, 4rem)"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "var(--font-sans), 'Plus Jakarta Sans', Inter, sans-serif"
    fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  title:
    fontFamily: "var(--font-sans), 'Plus Jakarta Sans', Inter, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "normal"
  body:
    fontFamily: "var(--font-sans), 'Plus Jakarta Sans', Inter, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "normal"
  label:
    fontFamily: "var(--font-mono), 'JetBrains Mono', monospace"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "0.06em"
rounded:
  sm: "6px"
  md: "10px"
  lg: "16px"
  full: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  "2xl": "48px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "#ffffff"
    rounded: "{rounded.lg}"
    padding: "12px 28px"
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
  card-studio:
    backgroundColor: "{colors.bg-surface}"
    textColor: "{colors.text-heading}"
    rounded: "{rounded.lg}"
    padding: "24px"
---

# Design System: Velora ID

## Overview

**Creative North Star: "The Precision Digital Forge"**

Velora ID memancarkan aura studio rekayasa perangkat lunak kelas enterprise yang tenang, kokoh, dan presisi tinggi. Menghindari estetika "AI-slop" yang sarat dengan gradien ungu murahan, kartu kaca berlebihan, dan animasi mengambang tanpa bobot. Antarmuka Velora dibangun di atas latar belakang void-slate pekat, garis tepi 1px yang tajam dengan iluminasi halus, serta aksen biru kobalt dan sian elektrik yang hanya menyala saat ada interaksi bermakna.

Setiap komponen memiliki bobot fisik dan kejelasan fungsional: teks tajam dengan kontras terukur, ruang bernapas lapang yang teratur secara matematis, serta tipografi hybrid modern (Plus Jakarta Sans untuk ekspresi modern humanis dan JetBrains Mono untuk metrik teknis/kategori).

**Key Characteristics:**
- **Obsidian & Deep Void Foundation:** Latar belakang bertingkat dari `#070C18` hingga `#0F172A` memberikan kedalaman tanpa silau.
- **Electric Blue Focus:** Warna biru (#2563EB) memimpin navigasi dan aksi utama; sian (#0EA5E9) memberikan sentuhan pendar visual yang tajam.
- **Strict Anti-Purple Policy:** Larangan mutlak untuk warna ungu, violet, atau fuchsia dalam semua token UI.
- **Micro-Interaction Tactility:** Tombol dan kartu merespons dengan elevasi halus (-2px) dan transisi terukur 200ms cubic-bezier.

## Colors

Palet warna Velora didesain untuk lingkungan gelap bertenaga tinggi (dark-mode first) dengan keterbacaan kontras tinggi dan identitas brand yang tegas.

### Primary
- **Electric Blue** (#2563EB): Digunakan untuk tombol CTA utama, teks highlight kunci, dan status aktif navigasi.
- **Cobalt Deep** (#1D4ED8): Digunakan untuk status hover tombol primary dan aksen border dinamis.
- **Midnight Blue** (#1E40AF): Digunakan untuk container aksen gelap dan background badge aktif.

### Secondary
- **Ocean Blue** (#0284C7): Digunakan untuk tag sekunder, ikon pendukung, dan elemen sub-grafis.

### Accent
- **Sky Cyan** (#0EA5E9): Digunakan untuk badge status inovasi, efek glow tipis, dan data grafik penting.
- **Ice Light** (#38BDF8): Digunakan untuk teks aksen terang dan detail halus pada dark card.

### Neutral
- **Void Dark** (#070C18): Background kanvas utama aplikasi dan landing page.
- **Obsidian Navy** (#0B132B): Background navbar, footer, dan layer latar belakang sekunder.
- **Slate Surface** (#0F172A): Background kartu utama (studio-card), dropdown, dan kontainer konten.
- **Slate Card** (#111827): Background panel input formulir dan modal dashboard.
- **Text Heading** (#F8FAFC): Teks judul utama (H1, H2, H3) dengan kontras maksimal.
- **Text Body** (#94A3B8): Teks paragraf dan deskripsi dengan kenyamanan baca jangka panjang.
- **Border Subtle** (rgba(255, 255, 255, 0.08)): Garis pemisah dan stroke kartu studio.

### Named Rules
**The Strict No-Purple Doctrine.** Warna ungu (#800080, #8B5CF6, #A855F7, dll.) dilarang keras digunakan pada seluruh komponen UI, teks, maupun latar belakang. Semua aksen visual wajib berada di spektrum biru dan sian.

**The Intentional Accent Rule.** Warna primary (#2563EB) dan accent (#0EA5E9) digunakan tidak lebih dari 15% dari total luas viewport. Keterbatasan penggunaannya adalah yang membuat elemen interaktif terasa bernilai dan berbobot.

## Typography

**Display & Body Font:** Plus Jakarta Sans (`var(--font-sans)`, Inter, sans-serif)  
**Technical/Label Font:** JetBrains Mono (`var(--font-mono)`, monospace)

**Character:** Kombinasi tipografi Plus Jakarta Sans menghadirkan kepribadian modern yang ramah namun berwibawa, dipadukan dengan JetBrains Mono untuk memberi sinyal presisi teknis pada badge, slug, dan metrik.

### Hierarchy
- **Display** (Bold 700, `clamp(2.5rem, 5vw, 4rem)`, line-height 1.1, tracking -0.02em): Headline hero utama pada halaman beranda.
- **Headline** (Bold 700, `clamp(1.75rem, 3.5vw, 2.5rem)`, line-height 1.2, tracking -0.01em): Judul seksi utama (About, Services, Portfolio, Blog).
- **Title** (SemiBold 600, `1.25rem` / 20px, line-height 1.4): Judul kartu layanan, kartu artikel, dan nama fitur.
- **Body** (Regular 400, `1rem` / 16px, line-height 1.6): Paragraf deskripsi dan konten utama (maksimal lebar optimal 65–75ch).
- **Label / Tech Badge** (Medium 500, `0.75rem` / 12px, tracking 0.06em, JetBrains Mono): Status badge, timestamp artikel, dan tag kategori.

### Named Rules
**The Semantic Font Rule.** JetBrains Mono hanya boleh digunakan untuk data angka, kode teknis, kategori slug, atau status badge. Jangan gunakan monospace untuk teks paragraf atau narasi deskriptif.

## Layout

Sistem layout menggunakan grid container responsif 12 kolom dengan batas maksimal `max-w-7xl` (`1280px`) di desktop dan padding adaptif (`px-4 sm:px-6 lg:px-8`).

- **Spacing Rhythm:** Kelipatan 8px (8px, 16px, 24px, 32px, 48px, 64px, 96px).
- **Section Rhythm:** Jarak vertikal antar seksi halaman landing page menggunakan padding `py-20` (80px) hingga `py-28` (112px) untuk menjaga keteraturan bernapas visual.
- **Responsive Breakpoints:**
  - `sm`: 640px (peralihan ke 2 kolom kartu)
  - `md`: 768px (munculnya navigasi desktop atau sidebar)
  - `lg`: 1024px (grid 3 kolom kartu layanan/portfolio)
  - `xl`: 1280px (container lebar penuh dengan margin studio)

## Elevation & Depth

Sistem Velora menggunakan filosofi **Tonal & Border Layering** daripada bayangan drop shadow pekat. Kedalaman dibentuk melalui perbedaan kegelapan layer latar belakang, efek blur kaca studio, dan garis batas 1px.

### Shadow Vocabulary
- **Studio Ambient Border** (`box-shadow: inset 0 1px 0 0 rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.4)`): Digunakan pada `.studio-card` untuk mengangkat kartu di atas void canvas.
- **Blue Precision Glow** (`box-shadow: 0 12px 30px -10px rgba(37, 99, 235, 0.2)`): Digunakan saat kartu interaktif atau tombol dalam kondisi hover.

### Named Rules
**The Flat-By-Default Rule.** Elemen berada dalam kondisi datar saat diam (rest). Iluminasi border glow atau elevasi halus hanya muncul sebagai respons terhadap interaksi pengguna (hover, focus-visible).

## Shapes

- **Border Radius Standar:**
  - `rounded-md` (`6px`): Badge kecil, tag inline, dan kontrol tombol mini.
  - `rounded-lg` (`10px`): Input field, textarea, dan tombol interaktif utama.
  - `rounded-xl` / `rounded-2xl` (`16px`): Kartu portofolio, kartu blog, dan kontainer seksi.
  - `rounded-full` (`9999px`): Status pill, avatar, dan icon badge.
- **Stroke Geometry:** 1px border tipis `rgba(255, 255, 255, 0.08)` menjaga siluet setiap kartu tetap tajam dan berdefinisi tinggi.

## Components

### Buttons
- **Shape:** Rounded 10px-12px (`rounded-lg` / `rounded-xl`), tinggi 44px-48px untuk target sentuh ergonomis.
- **Primary Button:** Background `#2563EB`, teks `#FFFFFF`, font weight 600, padding `12px 28px`.
  - Hover: Background `#1D4ED8`, `translateY(-2px)`, subtle blue glow `rgba(37, 99, 235, 0.25)`.
  - Active: `translateY(0)`.
- **Secondary / Outline Button:** Background transparan atau `rgba(255, 255, 255, 0.03)`, border 1px `rgba(255, 255, 255, 0.12)`, teks `#F8FAFC`.
  - Hover: Border color `#3B82F6`, background `rgba(59, 130, 246, 0.08)`.

### Cards (Studio Card)
- **Structure:** Background `rgba(15, 23, 42, 0.7)`, `backdrop-filter: blur(16px)`, border 1px `rgba(255, 255, 255, 0.08)`, radius 16px.
- **Interactive State:** Hover mengangkat elemen `-2px`, mengubah border menjadi `rgba(59, 130, 246, 0.4)`, dan memunculkan pendaran bayangan biru redup.

### Inputs / Form Fields
- **Structure:** Background `rgba(15, 23, 42, 0.9)`, border 1px `rgba(255, 255, 255, 0.12)`, radius 10px, teks `slate-100`, placeholder `slate-500`.
- **Focus:** Outline none, border `#3B82F6`, ring `3px rgba(59, 130, 246, 0.25)`.

### Navigation (Navbar)
- **Structure:** Floating atau sticky bar dengan background `rgba(11, 19, 43, 0.85)` berpadu `backdrop-filter: blur(12px)`.
- **Links:** Teks `slate-300`, hover transisi ke `text-white` dengan indikator aktif berbasis pendaran biru.

## Do's and Don'ts

### Do:
- **Do** gunakan varian biru (#2563EB, #1D4ED8, #0EA5E9) sebagai warna identitas tunggal untuk semua aksen.
- **Do** berikan border 1px `rgba(255, 255, 255, 0.08)` pada kartu bertema gelap agar tidak menyatu dengan background void.
- **Do** terapkan `focus-visible` ring pada setiap tombol dan link untuk menjaga kepatuhan aksesibilitas.
- **Do** manfaatkan JetBrains Mono pada elemen metrik, label versi, atau chip teknologi.
- **Do** jaga target klik elemen interaktif minimal 44x44px pada mode mobile.

### Don't:
- **Don't** gunakan warna ungu, violet, lavender, atau fuchsia di mana pun.
- **Don't** gunakan bayangan blur ungu/pink "cyberpunk" murahan yang membuat visual terlihat seperti template AI instan.
- **Don't** gunakan border tebal (>1px) kecuali untuk indikator status fokus aktif.
- **Don't** mematikan transisi tombol saat state berubah; selalu gunakan timing minimal 150ms-200ms.
- **Don't** menaruh teks abu-abu gelap di atas background hitam gelap yang melanggar rasio kontras WCAG AA (<4.5:1).
