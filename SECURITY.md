# Security Policy

## Supported Versions

| Branch | Supported |
| --- | --- |
| `main` | Yes |

## Security Architecture

- This repository is a static client-side React + Three.js application with no backend secrets or API keys stored in source control.
- Production deployments enforce HTTP security headers (`Content-Security-Policy`, `Strict-Transport-Security`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, and `Permissions-Policy`) via `vercel.json`.
- GitHub Actions runs TypeScript verification, production build checks, and `npm audit --omit=dev --audit-level=high` on every push and pull request targeting `main`.
- Dependabot monitors `npm` dependencies and GitHub Actions workflows weekly for security patches.

## Reporting a Vulnerability

If you discover a security vulnerability, please avoid opening a public issue and report it directly to:

- **Email**: `dakshmistri369@gmail.com`

Please include a clear description of the issue and steps to reproduce. Reports are acknowledged promptly.
