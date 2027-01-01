# Daksh Mistri — AI Research Engineer Portfolio

Interactive, tactile torn-newspaper 3D developer portfolio for **Mistri Daksh Ashokkumar** (AI Research Engineer), crafted with React 19, TypeScript, Three.js / React Three Fiber, custom GLSL paper-curl shaders, GSAP ScrollTrigger, Lenis, and Tailwind CSS.

[![CI & Security Gate](https://github.com/Dakshmistri369/daksh-new-portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/Dakshmistri369/daksh-new-portfolio/actions/workflows/ci.yml)

---

## Live Website Walkthrough

![Live walkthrough preview of Daksh Mistri's 3D torn-newspaper portfolio](docs/portfolio-preview.gif)

- **Full HD Walkthrough Video (`1280×720` WebM):** [`docs/portfolio-demo.webm`](docs/portfolio-demo.webm)

---

## Highlights

- **3D Torn-Paper WebGL Backdrop**: Procedural `CanvasTexture` broadsheets with seeded irregular torn alpha silhouettes, deckled fiber rims, backface ink bleed-through, and custom GLSL curl shaders (`src/shaders/paperCurlShader.ts`, `src/utils/newsprintTexture.ts`, `src/components/three/NewspaperScene.tsx`).
- **Editorial Broadsheet Composition**: Aged drafting-desk backdrop, multi-column Research Profile with measured benchmarks, asymmetrical Case Files grid with halftone plates, Classifieds Technical Skills ledger, Hackathons chronicle, and an interactive cutting-mat **Pinned Scrapboard** supporting drag + keyboard arrow-key nudging.
- **Attached Resume & Downloadable PDF**: Interactive `ResumeModal` and downloadable one-page PDF at [`public/Daksh_Mistri_Resume.pdf`](public/Daksh_Mistri_Resume.pdf).
- **Accessibility & Resilience**: WebGL `ErrorBoundary` CSS 3D fallback (`src/components/three/WebGLFallback.tsx`), `prefers-reduced-motion` support, skip-to-content navigation, and full keyboard navigation across modals and pinned notes.

---

## Featured Research & Engineering Projects

1. **Gujarati Voice-Based Agricultural Advisory System** — Eight-stage Gujarati–English voice RAG pipeline (Whisper, NLLB-200, BGE-M3, pgvector, Qwen2.5, Llama 3.1, Piper TTS, Meta MMS, gTTS, SQLite caching).
2. **Orbit Atlas — 2D and 3D Animation Skill for Coding Agents** — Local browser React/TypeScript/Canvas/Three.js animations with a 3,609-pose camera framing benchmark (`2,518 → 0` out-of-frame corners).
3. **Jarvise Desktop Assistant** — Local CPU Python voice assistant using 8-bit `faster-whisper`, VAD, Piper TTS, command safety checks, offline caching, and 98 passing automated tests (`1.27 s` load, `0.01 s` warm transcription, `3.34 s` synthesis).
4. **AgentGuard AI** — GitHub repository security & dependency scanner integrating Semgrep, Bandit, OSV, NVIDIA Nemotron, Redis + ARQ queues, FastAPI, and PostgreSQL.

---

## Tech Stack

- **Frontend & 3D**: React 19, TypeScript, Vite 6, Tailwind CSS, Three.js, `@react-three/fiber`, `@react-three/drei`, GSAP, Lenis, `lucide-react`
- **Deployment, Analytics & Security**: Vercel Vite hosting (`vercel.json` HTTP security headers & SPA rewrites), `@vercel/analytics` Web Analytics, GitHub Actions CI + `npm audit` gate, Dependabot weekly updates, and `SECURITY.md` disclosure policy

---

## Security Setup

| Control | File | Purpose |
| --- | --- | --- |
| HTTP Security Headers | [`vercel.json`](vercel.json) | Enforces `Strict-Transport-Security`, `Content-Security-Policy`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, and `Permissions-Policy` |
| CI & Audit Gate | [`.github/workflows/ci.yml`](.github/workflows/ci.yml) | Runs `npm ci`, `npm run typecheck`, `npm run build`, and `npm audit --omit=dev --audit-level=high` with `permissions: contents: read` |
| Dependency Patching | [`.github/dependabot.yml`](.github/dependabot.yml) | Weekly automated security PRs for `npm` and `github-actions` |
| Secret & Artifact Hygiene | [`.gitignore`](.gitignore) | Prevents `.env*`, `.vercel/`, `dist/`, `node_modules/`, keys, and logs from being committed |
| Vulnerability Disclosure | [`SECURITY.md`](SECURITY.md) | Documents supported branch and private disclosure contact (`dakshmistri369@gmail.com`) |

---

## Local Development

```bash
git clone https://github.com/Dakshmistri369/daksh-new-portfolio.git
cd daksh-new-portfolio
npm install
npm run dev
```

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start Vite development server |
| `npm run typecheck` | Run strict TypeScript check (`tsc --noEmit`) |
| `npm run build` | Type-check and build production bundle to `dist/` |
| `npm run preview` | Preview production build locally |

---

## Vercel Deployment Setup

This repository includes full Vercel configuration in [`vercel.json`](vercel.json):
- **Framework Preset**: `vite`
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **SPA Rewrites & Asset Caching**: Clean fallback to `/index.html` with immutable caching on `/assets/*` and strict security headers on all routes.
