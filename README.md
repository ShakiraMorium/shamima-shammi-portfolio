# Shamima Akter Shammi — Portfolio

A responsive React portfolio for **Shamima Akter Shammi**, a full-stack web developer from Bangladesh. The site presents her background, skills, education, project repositories, and contact details.

## Technology

- React 19 and Vite
- Tailwind CSS 4 with a small custom CSS design system
- Lucide icons

## Portfolio sections

- Home, About, Skills, Blog, Projects, Education, Contact
- Responsive navigation with active section state
- Project summaries and detail dialogs linked to public GitHub repositories
- Resume PDF preview, download, and print actions
- Contact form that prepares an email in the visitor's mail application
- Optional introduction-video embed configured in `src/data/personalInfo.js`

## Featured projects

Project descriptions and links are based on the public repositories:

- [EventHive](https://github.com/ShakiraMorium/EventHive) — TypeScript and Express event and ticket-booking API
- [Pet Adoption Shop](https://github.com/ShakiraMorium/Pet-Adoption-Shop) — React pet adoption storefront
- [HopeBridge Charity](https://github.com/ShakiraMorium/HopeBridge-Charity) — React and Django charity platform
- [MovieTheater](https://github.com/ShakiraMorium/MovieTheater) — React and TVMaze discovery application
- [Library Management](https://github.com/ShakiraMorium/library-management) — Django REST Framework library API
- [North-Vibe](https://github.com/ShakiraMorium/North-Vibe) — Next.js streetwear storefront prototype with an interactive canvas rack, product catalog, and browser-stored shopping bag

Repository images are used when available; the portfolio does not substitute synthetic project screenshots. The hero illustration is an original local SVG.

## Resume

The replaceable resume files live in `public/`:

- `Shamima_Shammi_Resume.pdf`
- `Shamima_Shammi_Resume.txt`

Replace the PDF at the same path to keep the site preview and download links working.

## Run locally

```sh
npm install
npm run dev
```

Create a production build with `npm run build` and run lint checks with `npm run lint`.
