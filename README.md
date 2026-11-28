# Nitin — Engineering Portfolio

A personal portfolio built with Next.js and TypeScript to showcase software engineering projects, technical decisions, and interactive demonstrations of backend concepts.

Rather than simply listing technologies, the portfolio explains how systems work, why particular engineering decisions were made, and what can be improved.

**Live portfolio:** [nitin-portfolio1-iota.vercel.app](https://nitin-portfolio1-iota.vercel.app/)

## Features

- **Responsive portfolio** — editorial typography and an asymmetric bento layout, designed for desktop, tablet, and mobile.
- **Engineering case studies** — dedicated project pages covering problems, solutions, architecture, features, challenges, testing, and future improvements.
- **Interactive architecture diagrams** — explore cache hits, cache misses, and metrics persistence.
- **Engineering Lab** — a browser-based LRU cache simulator supporting SET, GET, DELETE, eviction, hit/miss counters, hit rate, and operation logs.
- **Technical notes** — dynamic article pages for documenting software engineering concepts and lessons learned.
- **Professional profile** — education, skills, open-source contributions, contact links, and a downloadable resume.
- **Data-driven content** — update personal information, projects, and articles without changing presentation components.
- **SEO and discoverability** — page-specific metadata, sitemap, robots.txt, custom favicon, social sharing image, and a custom 404 page.
- **Automated testing** — Vitest unit tests and Playwright end-to-end tests across desktop and mobile viewports.

## Tech Stack

| Area | Technologies |
| --- | --- |
| Framework | Next.js (App Router), React |
| Language | TypeScript |
| Styling | Tailwind CSS, CSS variables |
| Icons | Lucide React |
| Interactive UI | React state and reducers |
| Unit testing | Vitest |
| End-to-end testing | Playwright |
| Code quality | ESLint, TypeScript |
| Deployment | Vercel |

## Featured Projects

| Project | Focus |
| --- | --- |
| [Universal Distributed Cache](https://nitin-portfolio1-iota.vercel.app/projects/distributed-cache) | Backend engineering, cache isolation, eviction policies, and metrics |
| [Hostel Management System](https://nitin-portfolio1-iota.vercel.app/projects/hostel-management-system) | Full-stack application, role-based access, room allocation, and approvals |
| [ReviewForge](https://nitin-portfolio1-iota.vercel.app/projects/review-forge) | AI-powered pull request review using GitHub Actions |

Explore the [Engineering Lab](https://nitin-portfolio1-iota.vercel.app/lab) to experiment with LRU caching in the browser.

## Architecture

The portfolio follows a static-first, component-based architecture. Content is separated from presentation, and client components are used for interactive features.

```mermaid
flowchart TD
    A["Next.js App Router"] --> B["Pages and Layouts"]
    B --> C["Reusable UI Components"]
    B --> D["Content Layer"]
    B --> E["Interactive Features"]
    D --> F["Profile, Projects, Case Studies, Articles"]
    E --> G["Cache Simulator"]
    G --> H["Pure TypeScript Reducer"]
    H --> I["Cache State and Metrics"]
```

No separate database or backend server is required for the portfolio. The engineering demonstrations run locally in the browser; independently deployed project services remain separate.

Dynamic project and article routes use route parameters and static generation to render pages from structured content.

## Project Structure

```text
nitin-portfolio/
├── public/
│   └── resume.pdf
├── src/
│   ├── app/
│   │   ├── page.tsx
│   │   ├── layout.tsx
│   │   ├── globals.css
│   │   ├── projects/
│   │   │   └── [slug]/
│   │   ├── lab/
│   │   ├── blog/
│   │   │   └── [slug]/
│   │   ├── about/
│   │   ├── contact/
│   │   ├── sitemap.ts
│   │   ├── robots.ts
│   │   └── opengraph-image.tsx
│   ├── components/
│   │   ├── ui/
│   │   ├── layout/
│   │   ├── sections/
│   │   ├── diagrams/
│   │   └── projects/
│   ├── data/
│   ├── features/
│   │   └── cache-simulator/
│   ├── lib/
│   ├── types/
│   └── tests/
├── tests/
│   └── e2e/
├── playwright.config.ts
└── package.json
```

## Getting Started

### Prerequisites

- Node.js (24.x recommended to match the planned CI environment)
- npm
- Git

### Installation

After cloning or downloading this repository, open the project directory and install dependencies:

```bash
npm ci
```

Create a `.env.local` file in the project root:

```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm run start
```

## Routes

| Route | Description |
| --- | --- |
| `/` | Homepage and featured projects |
| `/projects` | Project listing |
| `/projects/[slug]` | Engineering case studies |
| `/lab` | Interactive cache playground |
| `/blog` | Technical notes |
| `/blog/[slug]` | Individual articles |
| `/about` | Profile and technical background |
| `/contact` | Professional contact links |
| `/resume.pdf` | Downloadable resume |
| `/sitemap.xml` | Generated sitemap |
| `/robots.txt` | Crawler instructions |

## Engineering Lab: LRU Cache

The cache simulator demonstrates the Least Recently Used eviction strategy. Users can insert and retrieve entries, see access ordering change, and observe eviction when capacity is exceeded.

For example, with a capacity of three entries:

```text
SET A  → [A]
SET B  → [A, B]
SET C  → [A, B, C]
GET A  → [B, C, A]
SET D  → [C, A, D]  (B is evicted)
```

The core logic is implemented as a pure TypeScript reducer, making it independent of UI rendering and easy to unit test. The simulator is educational and does not connect to a live cache cluster.

## Testing

### Unit and Quality Checks

```bash
npm run lint
npm test
npm run build
npm run typecheck
```

### End-to-End Tests

Stop any currently running local server before running Playwright. Install the browser if it is not already available:

```bash
npx playwright install chromium
npm run test:e2e
```

The Playwright suite checks portfolio routes, individual project pages, blog articles, and other core functionality on desktop and mobile. It automatically starts the production server using the existing build.

View the HTML report:

```bash
npx playwright show-report
```

## Customization

Most portfolio content is stored in the data layer.

| File | Purpose |
| --- | --- |
| `src/data/profile.ts` | Personal details, headline, introduction, social links |
| `src/data/skills.ts` | Technical skills |
| `src/data/education.ts` | Academic background |
| `src/data/contributions.ts` | Open-source contributions |
| `src/data/projects.ts` | Projects and repository/demo links |
| `src/data/caseStudies.ts` | Detailed project documentation |
| `src/data/articles.ts` | Technical articles |
| `public/resume.pdf` | Resume |
| `src/app/globals.css` | Design tokens and theme |
| `src/lib/site.ts` | Site-level configuration |

When adding a project, ensure its ID in `projects.ts` matches a corresponding entry in `caseStudies.ts`. The homepage's featured cache diagram should also remain associated with the cache project.

## Deployment

The portfolio is deployed on Vercel at [nitin-portfolio1-iota.vercel.app](https://nitin-portfolio1-iota.vercel.app/).

For a new deployment, import the GitHub repository as a Next.js project, set the Node.js version to match your local environment, and configure the production environment variable:

```env
NEXT_PUBLIC_SITE_URL=https://nitin-portfolio1-iota.vercel.app
```

Redeploy after updating the environment variable so that metadata and sitemap URLs reflect the live website.

## Author

**Nitin** — Software Developer  
Information Technology, USICT (GGSIPU)

[GitHub @nitin-devx](https://github.com/nitin-devx)

---

Built to document what I learn, what I build, and the engineering decisions behind my work.
