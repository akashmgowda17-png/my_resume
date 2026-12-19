# Akash M — 3D Portfolio

React + TypeScript + Three.js portfolio with an animated 3D background, scroll reveals,
tilt cards, a typing hero, and a Contact section (Gmail, WhatsApp, GitHub, LinkedIn).

## 1. Add your WhatsApp number (important)

Open `src/config.ts` and set:

```ts
whatsapp: '919481647500', // country code + number, digits only
```

Your resume shows only 8 digits, so I left this empty. Until you set it, the WhatsApp
button opens WhatsApp without a chat selected.

All other text (about, skills, projects, links) is in the same file. To add a "View project"
button, paste a URL into a project's `link`.

## 2. Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build in dist/
```

## 3. Deploy to Vercel

1. Push this folder to a GitHub repository.
2. On vercel.com choose **Add New → Project**, import the repo.
3. Vercel auto-detects Vite (build `npm run build`, output `dist`). Click **Deploy**.

(Or run `npx vercel` from this folder.)

## Files

- `public/Akash_M_Resume.pdf` – the Resume button downloads this file
- `public/akash.jpg` – profile photo
- `src/components/Scene3D.tsx` – the Three.js background
