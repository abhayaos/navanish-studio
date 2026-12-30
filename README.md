# Navanish Studio

An original, responsive digital agency frontend with React, Vite, Tailwind CSS and React Router DOM.

## Start locally

```powershell
pnpm install
pnpm dev
```

Open the local URL printed by Vite.

## Routes

- / — Homepage
- /services — All services
- /services/:slug — Individual service
- /work — Filterable portfolio
- /work/:slug — Individual project
- /insights — Articles
- /insights/:slug — Individual article
- /about — Studio information
- /contact — Enquiry form
- Other routes — Not found

## Structure

- src/components/Header.jsx — Responsive navigation
- src/components/header.css — Navigation styles
- src/components/Shared.jsx — Shared layout and footer
- src/components/Sections.jsx — Homepage and reusable sections
- src/pages/Pages.jsx — Routed page content
- src/content.js — Editable services, projects, articles and FAQs
- src/styles.css — Tailwind import, theme and component styles

## Production

```powershell
pnpm build
pnpm preview
```

Configure production hosting to serve index.html for client-side routes.

Portfolio projects are fictional concepts. The contact form prepares an enquiry that can be copied or downloaded, but no message is sent until a backend is connected.

## Brand logo

Place the provided black-on-white logo at `public/navanish-logo.webp`. The navbar and footer display it with dark-theme contrast; until the file is added they show the Navanish Studio text lockup. The same image is referenced as the favicon.
"# navanish-studio" 
