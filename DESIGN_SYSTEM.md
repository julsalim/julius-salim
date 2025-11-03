# Julius Salim – Design System & Implementation Guide

Versi: 1.0  
Dokumen referensi jangka panjang untuk menjaga konsistensi brand pribadi Julius Salim (software engineer & entrepreneur). Karakter brand: futuristik, premium, minimal, estetis – terinspirasi Apple & Vercel.  

## 1. Brand Essence
- Futuristic premium minimalism.
- Elegan tanpa ramai (timeless, clean, high whitespace).
- Rasa percaya diri tenang (quiet confidence), bukan flashy.

## 2. Core Principles
1. Kejelasan di atas dekorasi.  
2. Hirarki halus (typography, spacing, tone warna).  
3. Slight depth (glass / soft shadow) secukupnya.  
4. Motion = subtle, purposeful (0.18–0.45s).  
5. Responsive first (mobile ≥ 360px → desktop widescreen).  

## 3. Color System
Primary canvas & text kontras tinggi; accent digunakan hemat hanya untuk interaksi (link, fokus, CTA utama). Semua warna tersedia dalam bentuk CSS Variable & Tailwind token.

| Token | Light | Dark | Usage |
|-------|-------|------|-------|
| --color-bg | #FAFAFA | #111111 | Body background utama |
| --color-bg-alt | #FFFFFF | #0E0E0E | Panel / card / surface |
| --color-surface | #FFFFFFD9 | #1C1C1ED9 | Layer elevated / glass |
| --color-border | #E5E5E5 | #2A2A2A | Divider, hairline |
| --color-border-strong | #CFCFCF | #3A3A3A | Field / card stronger border |
| --color-text | #111111 | #FAFAFA | Teks utama |
| --color-text-soft | #444444 | #B5B5B5 | Secondary / body muter |
| --color-text-faint | #6F6F6F | #7A7A7A | Metadata / captions |
| --color-accent | #3A5AFF | #3A5AFF | Link, CTA, fokus |
| --color-accent-hover | #254BFF | #254BFF | Hover accent |
| --color-accent-bg | #3A5AFF14 | #3A5AFF24 | Accent subtle background |
| --color-danger | #FF3B30 | #FF453A | Error |
| --color-warn | #FFCC00 | #FFD60A | Warning |
| --color-success | #34C759 | #30D158 | Success |

Accessibility: Kontras target teks utama ≥ 11:1, secondary ≥ 7:1 terhadap background aktif.

## 4. Elevation & Depth
Glassmorphism ringan: gunakan alpha + blur + soft border internal.

| Layer | Style (Light) | Style (Dark) | Token |
|-------|---------------|--------------|-------|
| Base | none | none | shadow-none |
| Subtle | 0 1px 2px rgba(0,0,0,0.04) | 0 1px 2px rgba(0,0,0,0.6) | --shadow-sm |
| Medium | 0 4px 16px -2px rgba(0,0,0,0.08) | 0 4px 18px -4px rgba(0,0,0,0.55) | --shadow-md |
| High | 0 8px 32px -4px rgba(0,0,0,0.12) | 0 8px 40px -6px rgba(0,0,0,0.50) | --shadow-lg |
| Glass | backdrop-filter: blur(20px) saturate(140%); border: 1px solid var(--color-border); | Sama | --surface-glass |

## 5. Radii & Shape Language
- Default radius: 12px.  
- Small chips/pill: 9999px (full).  
- Card / panel: 16px.  
- Input / button: 10–12px (konsisten).  
CSS Tokens:
```
--radius-xs: 4px;
--radius-sm: 8px;
--radius-md: 12px;
--radius-lg: 16px;
--radius-xl: 24px;
--radius-full: 9999px;
```

## 6. Spacing Scale
Units mengikuti ritme 4 → 8 → 12 → 16 → 24 → 32 → 40 → 48 → 64 → 80 → 96.  
Token (t = tailwind alias):
```
--space-1: 2px;  (t: 0.5)
--space-2: 4px;  (t: 1)
--space-3: 8px;  (t: 2)
--space-4: 12px; (t: 3)
--space-5: 16px; (t: 4)
--space-6: 24px; (t: 6)
--space-7: 32px; (t: 8)
--space-8: 40px; (t: 10)
--space-9: 48px; (t: 12)
--space-10: 64px; (t: 16)
--space-11: 80px; (t: 20)
--space-12: 96px; (t: 24)
```

## 7. Typography
Primary font stack: Geist (atau Inter / SF Pro fallback).  
Tailwind classes sudah dapat memanfaatkan `font-sans` (variable injection di `layout.tsx`).  

| Level | Token | Weight | Tracking | Example Class |
|-------|-------|--------|----------|---------------|
| H1 | 54–60px | 600–700 | -1% | text-5xl md:text-6xl font-semibold tracking-tight |
| H2 | 40–44px | 600 | -0.5% | text-4xl font-semibold |
| H3 | 28–32px | 600 | -0.5% | text-2xl md:text-3xl font-semibold |
| H4 | 22–24px | 600 | 0 | text-xl font-semibold |
| Body L | 18px | 400–500 | 0 | text-lg |
| Body M | 16px | 400 | 0 | text-base |
| Body S | 14px | 400 | 0 | text-sm |
| Caption | 12px | 400 | 2% | text-xs tracking-wide text-text-faint |

Do: Maks 2–3 ukuran berbeda per section. Hindari weight > 700.

## 8. Motion & Interaction
Durasi & easing token:
```
--ease-standard: cubic-bezier(0.4, 0, 0.2, 1);
--ease-emphasized: cubic-bezier(0.2, 0.8, 0.2, 1);
--ease-soft: cubic-bezier(0.33, 1, 0.68, 1);
--duration-fast: 120ms;
--duration-base: 200ms;
--duration-slow: 360ms;
```
Guidelines:
- Hover: elevate + subtle accent bg (alpha) + color shift ≤ 8% luminance.
- Focus: 2px ring accent (#3A5AFF) + 2px offset transparent ring (aksesibilitas).  
- Entrance: fade + translateY(4px) (duration-base).  
- Avoid bounce / overshoot.

## 9. Components (Patterns)
### Button
States: default, hover, active, focus, disabled, subtle, outline, ghost.
Token mapping:
```
.btn-base { font-weight:500; border-radius: var(--radius-md); padding: 0.625rem 1rem; line-height:1.2; }
.btn-primary { background: var(--color-accent); color:#fff; }
.btn-primary:hover { background: var(--color-accent-hover); }
.btn-outline { background: transparent; border:1px solid var(--color-border-strong); color: var(--color-text); }
.btn-ghost { background: transparent; color: var(--color-text-soft); }
```

### Card
```
.card { background: var(--color-surface); border:1px solid var(--color-border); border-radius: var(--radius-lg); box-shadow: var(--shadow-sm); }
.card.elevated { box-shadow: var(--shadow-md); }
```

### Navigation Bar
- Tinggi: 64px (desktop), 56px (mobile).  
- Style: glass (blur) + hairline border-bottom.

### Input Field
```
.field { background: var(--color-bg-alt); border:1px solid var(--color-border); border-radius: var(--radius-md); padding: 0.625rem 0.875rem; }
.field:focus { outline: none; box-shadow: 0 0 0 2px var(--color-accent); border-color: var(--color-accent); }
```

### Tag / Pill
Use accent bg alpha or neutral soft. Radius full.

## 10. Grid & Layout
- Container max width: 1240px (content), 1680px (hero media).  
- Breakpoints (Tailwind default ok).  
- Section vertical rhythm: 96px desktop, 64px tablet, 48px mobile.  

## 11. Theming (Dark Mode)
Handled via `prefers-color-scheme`. Pastikan accent tidak berubah drastis; gunakan konsistensi brand.

## 12. Asset & Imagery
- Gunakan noise halus / subtle gradient (off-white → pure white) jika area terlalu flat.  
- SVG icons minimal, stroke 1.5–2px, corner slightly rounded.

## 13. Implementation Steps
1. Tambah token (sudah ditambahkan ke `globals.css`).  
2. Buat utilities Tailwind tambahan jika perlu (opsional).  
3. Refactor komponen seiring build: hindari premature abstraction.  
4. Audit kontras (gunakan Lighthouse / axe).  
5. Tambah Storybook (opsional) jika skala membesar.  

## 14. Example Snippets
### Button (Tailwind)
```tsx
<button className="relative inline-flex items-center justify-center rounded-[var(--radius-md)] bg-[var(--color-accent)] px-4 py-2 text-sm font-medium text-white transition-colors duration-[var(--duration-base)] ease-[var(--ease-standard)] hover:bg-[var(--color-accent-hover)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[var(--color-accent-bg)]">
  Start Now
</button>
```

### Card Composition
```tsx
<div className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--shadow-sm)] p-6 backdrop-blur-xl">
  <h3 className="text-xl font-semibold tracking-tight mb-2">Title</h3>
  <p className="text-[var(--color-text-soft)] text-sm leading-relaxed">Deskripsi konten card...</p>
</div>
```

## 15. Accessibility Checklist
- Fokus jelas di semua elemen interaktif.  
- Target klik minimal 40px tinggi.  
- Tidak hanya warna untuk status (tambahkan ikon / text).  
- Kontras diuji dark & light.  

## 16. Roadmap (Opsional)
- v1: Landing + About + Projects + Contact.  
- v1.1: Blog (MDX) + RSS.  
- v1.2: Theming fine-grain (system / manual).  
- v2: Micro-interaction (scroll-based subtle reveal).  

## 17. Maintenance
Review visual konsistensi tiap 3 bulan. Revisi hanya jika ada alasan strategis (bukan sekedar “bosan”).

---
Dokumen ini menjadi single source of truth. Update versi jika ada perubahan signifikan.
