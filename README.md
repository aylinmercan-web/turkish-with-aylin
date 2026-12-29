# Turkish with Aylin

The website of my online Turkish teaching business: lesson booking, free learning resources, a level test and a bilingual blog.

**Live site:** [turkishwithaylin.com](https://turkishwithaylin.com)

![Home page](docs/screenshot-home.jpg)

## About the project

I have been teaching since 2016, and teaching Turkish online since 2020. I built this site to bring students to my own platform and give them free materials to keep learning between lessons. It is a live product with real users: students take the level test, book free trial lessons and contact me through its forms.

## Features

- **Lesson booking** with an embedded Cal.com calendar for free trials and private lessons
- **Level test**: 30 questions from A1 to C1 with instant scoring and tips for each level
- **Bilingual blog**: graded Turkish readings with an English translation per paragraph, a glossary and embedded videos
- **Practice tools**: a Turkish verb conjugation trainer and a daily word email
- **Free PDF guides** behind a simple email form
- **Pages for companies, exam preparation (TYS & TÖMER) and kids**, plus legal pages
- **Dark mode** and a responsive layout for phones, tablets and desktops

![Blog post](docs/screenshot-blog.jpg)

## Tech stack

| Area | Tools |
| --- | --- |
| Frontend | React 18, Vite, Tailwind CSS |
| Rendering | Static prerendering of every page at build time (React server rendering) for SEO, plus an automatic sitemap |
| Forms and email | FormSubmit (contact and booking forms), Brevo (newsletter and level test emails), Axios |
| Booking | Cal.com embed |
| Hosting | Cloudflare Pages, deployed from GitHub on every push |
| Code quality | ESLint |

## How it works

- **Content as data.** Blog posts, prices, testimonials, test questions and page texts live in `src/data`. Adding a blog post means adding one object to `posts.js`; the page, its meta tags and its sitemap entry are created automatically.
- **Prerendering.** `prerender.js` renders every route to static HTML after the Vite build, so search engines see the full content of each page without running JavaScript.
- **Lightweight routing.** Routes are resolved from the URL path in `App.jsx`, which keeps the bundle small for a site of this size.
- **Small, reusable components.** For example, one `GuideCard` serves every free guide, and one `SectionPage` builds every content page from a list of sections.

## Project structure

```
src/
  components/   UI components, grouped by feature (booking, level-test, forms, companies)
  pages/        One component per route
  data/         Content: posts, prices, level test, legal texts, page texts
  api/          Form and newsletter requests
  hooks/        Shared form logic
  utils/        Page meta tags, paths
public/         Fonts, images, audio, PDFs
prerender.js    Generates static HTML and the sitemap after the build
```

## Running locally

```bash
npm install
npm run dev       # development server at http://localhost:5173
npm run build     # production build with prerendering, output in dist/
npm run lint
```

## Author

**Aylin Mercan**: Language instructor and junior developer
[LinkedIn](https://www.linkedin.com/in/aylin-mercan-7ab5a9249) · [GitHub](https://github.com/aylinmercan-web)
