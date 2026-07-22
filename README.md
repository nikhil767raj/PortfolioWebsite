# Nikhil Raj — Portfolio

Personal portfolio site, built with React, TypeScript, Vite, and Tailwind CSS.

## Getting started

```bash
npm install
cp .env.example .env   # then fill in your EmailJS keys, see EmailJS_Setup_Guide.md
npm run dev
```

## Scripts

- `npm run dev` — start the local dev server
- `npm run build` — type-check and build for production into `dist/`
- `npm run preview` — preview the production build locally
- `npm run lint` — run Oxlint

## Project structure

```
src/
  components/   section & UI components (Navbar, Header, About, Skills, ...)
  data/         portfolio content (skills, experience, education, projects)
  hooks/        scroll-reveal, active-section, and scroll-state hooks
```

Contact form email delivery uses [EmailJS](https://www.emailjs.com/) — see
`EmailJS_Setup_Guide.md` for setup and required environment variables.
