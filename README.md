# Glitch Lab

> Experiment. Distort. Create.

## Deskripsi Project

**Glitch Lab** adalah playground kreatif berbasis browser untuk memanipulasi gambar, menerapkan efek glitch, dan membuat seni generatif. Pengguna bisa mengunggah gambar sendiri atau membuat visual dari nol, menyusun beberapa efek sekaligus, mengatur parameternya secara real-time.

Alurnya sederhana: **upload atau generate → susun effect stack → atur parameter → lihat preview langsung → export atau simpan project**. Setiap efek adalah layer terpisah yang bisa diurutkan, dimatikan, di-reset, dan digabung. Kalau satu efek gagal, render tetap jalan karena error-nya diisolasi per layer.

Semua pemrosesan terjadi di perangkat pengguna. Gambar tidak dikirim ke server, project disimpan di IndexedDB, dan hasil akhir bisa di-export sebagai PNG atau JPG hingga 4096 px. Aplikasi tetap bisa dipakai offline setelah aset termuat.

**Fitur utama**

- Enam efek stackable: RGB Split, Color Shift, Pixelate, Noise Generator, Scanlines, dan Digital Tear.
- Undo/redo, reset effect, before/after comparison, dan random experiment generator.
- Delapan preset siap pakai dengan thumbnail yang dirender oleh pipeline efek asli.
- Generative Lab dengan mode Particle field, Orbital rings, dan Signal lattice.
- My Projects untuk menyimpan, membuka, dan menghapus eksperimen lokal.
- Panel editor yang berubah menjadi drawer di layar kecil.

**Cocok untuk:** eksperimen visual, konten sosial, materi presentasi, prototipe ide desain, atau sekadar bermain dengan tekstur dan distorsi.

**Stack:** React 19 + TypeScript + Vite, Tailwind CSS v4, Zustand, Framer Motion, Canvas 2D, dan IndexedDB.

**Status:** kriteria MVP di PRD sudah terpenuhi. Yang masih di roadmap: JSON import/export, efek WebGL/GLSL, export GIF, custom preset, dan eksperimen 3D opsional.

Dokumen kebutuhan produk ada di [`Glitch_Lab_PRD.md`](./Glitch_Lab_PRD.md).

---

## Features

### Studio

- Image upload with type and size validation (PNG, JPG, WEBP, GIF · 20 MB max), drag & drop, and a built-in demo artwork.
- Six stackable effects: **RGB Split**, **Color Shift**, **Pixelate**, **Noise Generator**, **Scanlines**, **Digital Tear**.
- Live preview with capped preview resolution, full-resolution export.
- Effect stack with reorder, enable/disable, remove, and per-effect reset.
- Parameter sliders with numeric inputs, seeds for reproducible noise and tearing.
- Undo / redo history (coalesced for slider drags), clear stack, and before/after comparison.
- Random experiment generator that builds a valid stack with random parameters.
- PNG and JPG export at up to 4096 px.
- Save projects locally with IndexedDB, including source image and thumbnail.

### Preset gallery

Eight curated looks — Cyberpunk, Retro VHS, Digital Chaos, Broken Signal, Monochrome, Dream Distortion, Neon Noise, Analog Decay. Preview thumbnails are rendered on the fly by the real effect pipeline.

### Generative Lab

Three generator modes rendered on canvas:

- **Particle field**
- **Orbital rings**
- **Signal lattice**

Controls for density, element size, hue, saturation, and seed. Animated preview at ~30 fps (paused automatically when the system asks for reduced motion), PNG export, and a one-click handoff to the Studio.

### Project library

My Projects lists locally saved experiments with thumbnails, dimensions, effect counts, open, and delete with confirmation.

---

## Tech stack

| Layer       | Technology                                                  |
| ----------- | ----------------------------------------------------------- |
| UI          | React 19 + TypeScript                                       |
| Build       | Vite                                                        |
| Styling     | Tailwind CSS v4                                             |
| State       | Zustand                                                     |
| Motion      | Framer Motion                                               |
| Icons       | Lucide                                                      |
| Rendering   | Canvas 2D / ImageData pipeline                              |
| Persistence | IndexedDB (native API)                                      |
| Fonts       | Space Grotesk + JetBrains Mono (self-hosted via Fontsource) |
| Tests       | Vitest                                                      |

Every installed package and its purpose is documented in [`LibraryInstallation.md`](./LibraryInstallation.md).

## Copy language

Product names, navigation, buttons, effect names, preset names, and parameter labels stay in English. Descriptive copy — paragraphs, taglines, helper text, toasts, and error messages — is written in Indonesian.

---

## Getting started

```bash
npm install
npm run dev
```

Open the printed local URL. No environment variables, accounts, or backend are required.

### Scripts

| Command           | Description                         |
| ----------------- | ----------------------------------- |
| `npm run dev`     | Start the Vite dev server           |
| `npm run build`   | Type-check and build for production |
| `npm run preview` | Preview the production build        |
| `npm run lint`    | Run ESLint                          |
| `npm run format`  | Format with Prettier                |
| `npm run test`    | Run Vitest                          |

---

## Project structure

```
src/
├─ engine/              # Rendering core, isolated from React
│  ├─ effects.ts        # Effect definitions + apply functions
│  ├─ presets.ts        # Built-in preset stacks
│  ├─ renderer.ts       # Render pipeline, effect isolation, scaling
│  ├─ types.ts          # Effect / parameter / project contracts
│  ├─ utils.ts          # Seeded RNG, clamping, validation helpers
│  └─ validation.ts     # Project JSON validation (schema + migration guard)
├─ store/               # Zustand stores (studio editor, toasts)
├─ lib/                 # Demo artwork, generative renderer, IndexedDB, export
├─ components/
│  ├─ studio/           # Toolbar, library, stack, properties, canvas
│  ├─ presets/          # Live preset preview canvas
│  ├─ home/             # Hero preview
│  ├─ layout/           # Navbar, footer, app shell
│  └─ ui/               # Button, LinkButton, Modal, Toggle, Toaster
├─ hooks/               # Image upload and preset application
└─ pages/               # Home, Studio, Generative, Presets, Projects, About
```

### Rendering pipeline

1. The source image is drawn to a canvas at preview resolution.
2. Each enabled effect in the stack is applied in order.
3. Every effect runs inside `ctx.save()` / `ctx.restore()` with error isolation, so one failure cannot break the frame.
4. On export, the same pipeline runs at full resolution (capped at 4096 px) on an offscreen canvas.
5. Effect parameters are validated and clamped before entering the engine.

New effects only need a definition in `src/engine/effects.ts` with a `type`, parameter list, and `apply(ctx, params)` function. The UI library, parameter controls, validation, and presets pick it up automatically.

---

## Data & privacy

- Images never leave the device.
- No account, analytics, or backend.
- Saved projects live in IndexedDB and disappear if browser site data is cleared.
- Invalid project JSON is rejected by `validateProjectConfig` before it reaches the renderer.

---

## Roadmap status

| Phase                                                              | Status      |
| ------------------------------------------------------------------ | ----------- |
| 1 — Foundation (editor, 5+ effects, stacking, export)              | Shipped     |
| 2 — Creative tools (undo/redo, presets, random, before/after, JPG) | Shipped     |
| 3 — Generative Lab (particles, orbits, lattice)                    | In progress |
| 4 — Project management (IndexedDB save/open/delete)                | In progress |

Still open: JSON import/export UI, WebGL/GLSL effects, animated/GIF export, custom presets, optional 3D experiments.
