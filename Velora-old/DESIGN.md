---
name: Velora ID
description: Studio Rekayasa Perangkat Lunak & Sistem Digital Profesional
colors:
  primary: "#2563eb"
  primary-hover: "#1d4ed8"
  primary-deep: "#1e40af"
  primary-light: "#60a5fa"
  secondary: "#f97316"
  secondary-hover: "#ea580c"
  secondary-light: "#fb923c"
  secondary-amber: "#f59e0b"
  neutral-white: "#ffffff"
  neutral-light: "#f8fafc"
  accent-cyan: "#0ea5e9"
  accent-emerald: "#10b981"
  bg-void: "#070c18"
  bg-navy: "#0b132b"
  bg-surface: "#0f172a"
  bg-card: "#111827"
  bg-paper: "#faf9f7"
  text-heading: "#f8fafc"
  text-body: "#94a3b8"
  text-muted: "#64748b"
  border-subtle: "rgba(255, 255, 255, 0.08)"
  border-highlight: "rgba(59, 130, 246, 0.4)"
  border-orange: "rgba(249, 115, 22, 0.4)"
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
    textColor: "{colors.neutral-white}"
    rounded: "{rounded.lg}"
    padding: "12px 28px"
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
  button-accent-orange:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.neutral-white}"
    rounded: "{rounded.lg}"
    padding: "12px 28px"
  card-studio:
    backgroundColor: "{colors.bg-surface}"
    textColor: "{colors.text-heading}"
    rounded: "{rounded.lg}"
    padding: "24px"
---

# Design System: Velora ID

## Overview

**Creative North Star: "The Precision Digital Forge"**

Velora ID memancarkan perpaduan otoritas teknis studio enterprise dengan dinamisme inovasi modern. Identitas visual Velora dipimpin oleh trio warna utama yang kontras dan bertenaga: **Biru Elektrik, Oranye Hangat/Energetik, dan Putih Bersih**. Kombinasi ini menegaskan posisi Velora sebagai studio rekayasa perangkat lunak yang tangguh (biru), inovatif dan berorientasi aksi (oranye), serta transparan dan presisi (putih).

Warna-warna pendukung seperti Sian (`#0EA5E9`), Emerald/Green (`#10B981` untuk status operasional & WhatsApp), Amber, dan Dark Void/Slate (`#070C18`, `#0F172A`) diizinkan penuh untuk memperkaya visual. **Satu-satunya warna yang dilarang keras di seluruh sistem adalah warna UNGU (violet, fuchsia, magenta).**

**Key Characteristics:**
- **The Core Triad (Biru, Oranye, Putih):** Biru (#2563EB) sebagai pondasi stabilitas sistemik, Oranye (#F97316) sebagai aksen aksi, energi, dan penekanan presisi, serta Putih (#FFFFFF) untuk kontras prima.
- **Obsidian & Deep Void Foundation:** Latar belakang bertingkat dari `#070C18` hingga `#0F172A` memberikan kedalaman tanpa silau, berpadu harmonis dengan seksi editorial light canvas (`#FAF9F7`).
- **Strict Anti-Purple Policy:** Larangan mutlak hanya berlaku untuk warna ungu/violet. Seluruh spektrum warna lain (biru, orange, putih, cyan, emerald, amber, slate) sah dan bebas digunakan secara harmonis.
- **Tactile Micro-Interactions:** Tombol dan kartu merespons interaksi dengan elevasi terukur (-2px) dan transisi halus (150ms-250ms).

## Colors

Palet warna Velora mengusung harmoni trio **Biru - Oranye - Putih** dengan dukungan warna fungsional:

### Primary (Biru)
- **Electric Blue** (#2563EB): Warna dominan brand untuk aksi utama, link navigasi, dan badge fokus.
- **Cobalt Deep** (#1D4ED8): Status hover tombol primary dan border sorotan dinamis.
- **Midnight Blue** (#1E40AF): Container aksen gelap dan background badge aktif.

### Secondary (Oranye & Amber)
- **Vibrant Orange** (#F97316): Digunakan untuk aksen penekanan khusus, teks sorotan hero ("Presisi"), badge teknis eksklusif, dan tombol aksi konversi gabungan (Blue-to-Orange CTA).
- **Deep Orange** (#EA580C): Status hover dan border aktif untuk elemen bertema oranye.
- **Amber Glow** (#F59E0B / #FB923C): Digunakan untuk rating bintang, badge prioritas, dan gradasi hangat.

### Neutral & Highlights (Putih & Canvas)
- **Pure White** (#FFFFFF): Teks judul utama pada latar gelap, latar kartu seksi terang, dan tombol kontras tinggi.
- **Snow Light** (#F8FAFC): Teks heading kontras tinggi dan elemen highlight.
- **Void Dark** (#070C18): Background kanvas utama aplikasi dan landing page.
- **Obsidian Navy** (#0B132B): Background navbar, footer, dan layer latar belakang sekunder.
- **Slate Surface** (#0F172A): Background kartu studio (studio-card), dropdown, dan kontainer konten.
- **Paper Studio** (#FAF9F7): Kanvas terang untuk seksi editorial (Portfolio, Services, Blog list).

### Tertiary & Accents (Bebas Selain Ungu)
- **Sky Cyan** (#0EA5E9): Pendaran data real-time, grafik performa, dan info badge.
- **Emerald Green** (#10B981): Indikator status server online, NIB aktif, dan tombol komunikasi WhatsApp.

### Named Rules
**The Strict No-Purple Doctrine.** HANYA warna ungu (#800080, #8B5CF6, #A855F7, dll.) yang dilarang keras di proyek ini. Warna biru, oranye, putih, cyan, emerald, amber, dan slate bebas dikombinasikan.

**The Core Triad Rule.** Setiap seksi halaman utama harus memancarkan harmoni Biru (kepercayaan), Oranye (energi & aksi), dan Putih (kejelasan).

## Typography

**Display & Body Font:** Plus Jakarta Sans (`var(--font-sans)`, Inter, sans-serif)  
**Technical/Label Font:** JetBrains Mono (`var(--font-mono)`, monospace)

### Hierarchy
- **Display** (Bold 700, `clamp(2.5rem, 5vw, 4rem)`, line-height 1.1, tracking -0.02em): Headline hero utama pada halaman beranda.
- **Headline** (Bold 700, `clamp(1.75rem, 3.5vw, 2.5rem)`, line-height 1.2, tracking -0.01em): Judul seksi utama (About, Services, Portfolio, Blog).
- **Title** (SemiBold 600, `1.25rem` / 20px, line-height 1.4): Judul kartu layanan, kartu artikel, dan nama fitur.
- **Body** (Regular 400, `1rem` / 16px, line-height 1.6): Paragraf deskripsi dan konten utama (optimal 65–75ch).
- **Label / Tech Badge** (Medium 500, `0.75rem` / 12px, tracking 0.06em, JetBrains Mono): Status badge, timestamp artikel, dan tag kategori.

## Layout

- **Container:** `max-w-7xl` (`1280px`) di desktop dengan padding adaptif (`px-4 sm:px-6 lg:px-8`).
- **Grid Rhythm:** Skala 8px (8px, 16px, 24px, 32px, 48px, 64px, 96px).
- **Alternating Section Rhythm:** Transisi berirama antara Dark Canvas (`#070C18`) dan Studio Paper Canvas (`#FAF9F7`).

## Elevation & Depth

- **Studio Ambient Border** (`box-shadow: inset 0 1px 0 0 rgba(255, 255, 255, 0.08), 0 20px 40px -15px rgba(0, 0, 0, 0.4)`): Digunakan pada `.studio-card`.
- **Blue & Orange Glow**: Pendaran halus biru (`rgba(37, 99, 235, 0.25)`) atau oranye (`rgba(249, 115, 22, 0.25)`) saat elemen berada pada status interaktif aktif.

## Shapes

- `rounded-md` (`6px`): Badge kecil, tag inline, dan kontrol tombol mini.
- `rounded-lg` / `rounded-xl` (`10px` / `16px`): Input field, kartu studio, kartu portofolio, dan tombol interaktif.
- `rounded-full` (`9999px`): Status pill, avatar, dan icon badge.

## Components

### Buttons
- **Primary Blue Button:** Background `#2563EB`, teks `#FFFFFF`, padding `12px 28px`, radius 10px-12px.
- **Signature Blue-to-Orange Button:** Background gradient `from-blue-600 to-orange-500` (atau oranye solid `#F97316`), teks `#FFFFFF`, dengan bayangan responsif.
- **Secondary / Outline Button:** Background transparan dengan border 1px `rgba(255, 255, 255, 0.12)`, teks `#F8FAFC`.

### Cards (Studio Card)
- Dark Card: `rgba(15, 23, 42, 0.7)` dengan `backdrop-filter: blur(16px)` dan border 1px `rgba(255, 255, 255, 0.08)`.
- Light Paper Card: `#FFFFFF` dengan border 1px `rgba(226, 232, 240, 0.9)` dan bayangan lembut.

## Do's and Don'ts

### Do:
- **Do** gunakan kombinasi Biru, Oranye, dan Putih sebagai identitas utama brand Velora ID.
- **Do** manfaatkan warna pendukung seperti sian, hijau zamrud (emerald), amber, dan slate untuk konteks fungsional.
- **Do** pertahankan target sentuh tombol minimal 44x44px pada tampilan layar sentuh/mobile.
- **Do** gunakan font JetBrains Mono untuk metrik, kode, kategori slug, dan label teknis.

### Don't:
- **Don't** gunakan warna ungu, violet, lavender, magenta, atau fuchsia di elemen mana pun.
- **Don't** menghapus warna oranye atau putih karena keduanya adalah pilar identitas resmi Velora bersama biru.
