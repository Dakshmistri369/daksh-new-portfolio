# Garam Cup — Daksh Mistri Portfolio

Interactive, tactile torn-newspaper 3D developer portfolio for **Mistri Daksh Ashokkumar** (AI Research Engineer), crafted with React 19, TypeScript, Three.js / React Three Fiber, custom GLSL paper-curl shaders, GSAP ScrollTrigger, Lenis, and Tailwind CSS.

## Highlights

- **3D Torn-Paper WebGL Backdrop**: Procedural `CanvasTexture` broadsheets with seeded irregular torn alpha silhouettes, deckled fiber rims, and custom double-sided GLSL curl shaders (`src/shaders/paperCurlShader.ts`, `src/utils/newsprintTexture.ts`, `src/components/three/NewspaperScene.tsx`).
- **Editorial Broadsheet Layout**: Aged drafting-desk backdrop, multi-column Research Profile with measured benchmarks, asymmetrical Case Files grid, Classifieds Technical Skills ledger, Hackathons timeline, and an interactive cutting-mat **Pinned Scrapboard** with drag & keyboard nudging.
- **Attached Resume & PDF**: Interactive `ResumeModal` and downloadable one-page PDF at [`public/Daksh_Mistri_Resume.pdf`](public/Daksh_Mistri_Resume.pdf).
- **Accessibility & Resilience**: WebGL `ErrorBoundary` CSS fallback, `prefers-reduced-motion` support, skip-to-content navigation, and full keyboard accessibility.

## Featured Research & Engineering Projects

1. **Gujarati Voice-Based Agricultural Advisory System** — 8-stage Gujarati–English voice RAG pipeline (Whisper, NLLB-200, BGE-M3, pgvector, Qwen2.5, Llama 3.1, Piper TTS, Meta MMS, gTTS, SQLite caching).
2. **Orbit Atlas — 2D and 3D Animation Skill for Coding Agents** — Deterministic local React/TypeScript/Canvas/Three.js animations with a 3,609-pose camera framing benchmark (`2,518 -> 0` corner overflows).
3. **Jarvise Desktop Assistant** — Local CPU Python voice assistant using 8-bit `faster-whisper`, VAD, Piper TTS, safety checks, offline caching, and 98 passing automated tests.
4. **AgentGuard AI** — GitHub repository security & dependency scanner integrating Semgrep, Bandit, OSV, NVIDIA Nemotron, Redis + ARQ queues, FastAPI, and PostgreSQL.

## Tech Stack

- **Frontend & 3D**: React 19, TypeScript, Vite 6, Tailwind CSS, Three.js, `@react-three/fiber`, `@react-three/drei`, GSAP, Lenis, `lucide-react`
- **Security & CI**: Strict HTTP security headers in `vercel.json`, GitHub Actions CI + `npm audit` gate, Dependabot automated security updates, and `SECURITY.md` disclosure policy

## Local Development

```bash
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

## Deployment (Vercel)

1. Push the `main` branch to GitHub (`Dakshmistri369/garam-cup`).
2. Import or link the repository in Vercel using Vite (`npm run build` -> `dist/`).
3. Production security headers (`CSP`, `HSTS`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`) are automatically applied via [`vercel.json`](vercel.json).
