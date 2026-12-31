# Shamima Akter Shammi — Portfolio

A responsive React portfolio for **Shamima Akter Shammi**, a full-stack web developer from Bangladesh. The site presents her background, skills, education, project repositories, and contact details.

## Technology

- React 19 and Vite
- Tailwind CSS 4 with a small custom CSS design system
- Lucide icons
- Three.js

## Portfolio sections

- Home, About, Skills, Projects, Blog, My Edge, Education, Journey, Development Process, Digital Growth, FAQ, Contact
- Responsive navigation for Home, About, Skills, Blog, Projects, and Contact
- Project summaries and detail dialogs linked to public GitHub repositories
- One-click Resume / CV PDF download, plus resume preview and print actions in the footer
- Contact form that prepares an email in the visitor's mail application
- Responsive local video players for the blog stories and personal introduction

## Featured projects

Project descriptions and links are based on the public repositories:

- [EventHive](https://github.com/ShakiraMorium/EventHive) — TypeScript and Express event and ticket-booking API
- [Pet Adoption Shop](https://github.com/ShakiraMorium/Pet-Adoption-Shop) — React pet adoption storefront
- [HopeBridge Charity](https://github.com/ShakiraMorium/HopeBridge-Charity) — React and Django charity platform
- [MovieTheater](https://github.com/ShakiraMorium/MovieTheater) — React and TVMaze discovery application
- [Library Management](https://github.com/ShakiraMorium/library-management) — Django REST Framework library API
- [North-Vibe](https://github.com/ShakiraMorium/North-Vibe) — Next.js streetwear storefront prototype with an interactive canvas rack, product catalog, and browser-stored shopping bag

Project cards use available logos, illustrative previews, or project-related images; visuals are not necessarily screenshots from a running application. The hero portrait is stored in `public/assets/`.

Video files are stored in `public/videos/`. The personal introduction video path is configured by `introductionVideo` in `src/data/personalInfo.js`.

## Deployment

GitHub Actions builds use the repository subpath for GitHub Pages, while local and Vercel builds use the site root. Public images, videos, and the resume use Vite's configured base path.

The three local videos total about 119 MB, which exceeds the 100 MB source-upload limit for Vercel Hobby CLI deployments. Reduce the media payload or use separately hosted video files before deploying with `deploy-vercel.bat`.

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
