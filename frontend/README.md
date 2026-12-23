# dominic-myb.github.io

This is the frontend for my personal portfolio, live at [dominic-myb.github.io](https://dominic-myb.github.io).

## Stack

- React 19 + TypeScript
- Vite 8
- Tailwind CSS v4
- Motion (`motion/react`)
- ESLint + pnpm

## Sections & Features

- **Hero & About:** quick intro, downloadable resume, and my education/experience timeline
- **Projects:** project cards with hover video previews (WebM/MP4) and links to GitHub
- **Skills & Certifications:** grouped tech stack plus links to my freeCodeCamp and Codingame certificates
- **Contact:** direct email button, copy-to-clipboard email, and social links
- **Light & dark mode:** follows the system theme across the whole site

## Structure

```text
frontend/
├── public/assets/       # icons, avatar, resume PDF, project thumbnails & videos
└── src/
    ├── components/
    │   ├── sections/    # page sections (header, hero, about, projects, skills, etc.)
    │   └── ui/          # reusable UI pieces (blurtext, button, section-heading)
    ├── constants/       # portfolio-data.ts (all site data)
    └── lib/utils/       # cn.ts class helper
```

## Running Locally

Requires Node.js and `pnpm`.

```bash
git clone https://github.com/dominic-myb/dominic-myb.github.io.git
cd dominic-myb.github.io/frontend
pnpm install
pnpm dev
```

### Scripts

| Command | What it does |
| --- | --- |
| `pnpm dev` | Start the local dev server |
| `pnpm build` | Type-check (`tsc -b`) and build for production |
| `pnpm preview` | Preview the production build locally |
| `pnpm lint` | Run ESLint |
| `pnpm lint:fix` | Run ESLint and auto-fix issues |

## Find Me

- [GitHub](https://github.com/dominic-myb)
- [LinkedIn](https://www.linkedin.com/in/dominic-esguerra/)
- [LeetCode](https://leetcode.com/desguerra246/)
- [dominic.arenal.esguerra@gmail.com](mailto:dominic.arenal.esguerra@gmail.com)
