# Fealtyx Assignment (Bug Tracker)

This repository contains a Bug Tracker / task management UI built with Next.js.

## What I changed
- Removed occurrences of `v0` from project metadata.

## Quick start (recommended)
Prerequisites:
- Node.js (v18 or v20 recommended)
- npm (comes with Node.js) or pnpm (optional — this repo contains a pnpm lockfile)

Install and run (fast):

```bash
# Install dependencies (use npm; --legacy-peer-deps was used to avoid a peer conflict)
npm install --legacy-peer-deps

# Start dev server
npm run dev

# Build and run production
npm run build
npm start
```

Notes:
- The project uses `vaul` which currently has a peer dependency requiring React <= 18. In this workspace I used `npm install --legacy-peer-deps` to install packages successfully while keeping React 19. For a long-term fix consider either:
  - Downgrading `react` and `react-dom` to `^18` in `package.json`, or
  - Replacing `vaul` usage (see `components/ui/drawer.tsx`) with a compatible drawer implementation (Radix UI, Headless UI, or custom).

## Suggested Node version
Use an LTS Node (v18 or v20) — if you hit build errors, try Node 18.

## Git / Push
I will attempt to push this README to the GitHub repo you provided: https://github.com/gaurav312agarwal/fealtyx-assignment.git

If push fails due to authentication, ensure you have write access to that repo and your local environment has credentials (ssh key or PAT for HTTPS). Example to add origin and push:

```bash
git remote add origin https://github.com/gaurav312agarwal/fealtyx-assignment.git
git push -u origin main
```

Replace `main` with your current branch if different.

---
If you'd like, I can:
- Downgrade React to ^18 and re-run an install and a build
- Replace `vaul` with Radix drawer and remove the dependency
- Add an `.nvmrc` with a recommended Node version

If you want me to push now, I'll commit and attempt the push and report the result.
