# CV Builder

A professional, privacy-friendly CV builder built with React + TypeScript. Enter your details, preview your CV in real time, and download a polished, print-ready PDF.

## Features

- **Guided form** for personal info, summary, experience, education, skills, and optional sections (projects, certifications, languages)
- **Live preview** that updates as you type
- **Two professional templates** (Classic and Modern) plus **A4 / US Letter** paper-size selection
- **PDF download** (A4, text-based and selectable) generated client-side
- **Autosave draft** to your browser (localStorage) — no account needed
- **Sample data** to see the layout instantly
- **Responsive** layout with mobile edit/preview toggle
- **Privacy-first**: your data stays in your browser

## Tech stack

- React 18 + TypeScript + Vite
- Tailwind CSS
- React Hook Form + Zod (validation)
- `@react-pdf/renderer` (PDF generation)

## Getting started

### Prerequisites
- Node.js 18+ and npm

### Install
```bash
npm install
```

### Run locally
```bash
npm run dev
```
Then open the URL shown in the terminal (usually http://localhost:5173).

### Build for production
```bash
npm run build
```

### Preview the production build
```bash
npm run preview
```

## Deploy

This is a static site. You can deploy the `dist/` folder to any static host:

- **Vercel**: import the repo/folder, framework = Vite, build command `npm run build`, output `dist`.
- **Netlify**: build command `npm run build`, publish directory `dist`.

## Notes

- PDF generation happens entirely in the browser; no CV data is uploaded to a server.
- The draft is stored in `localStorage` under the key `cv-builder-draft-v1`. Use the "Clear draft" action to remove it.
