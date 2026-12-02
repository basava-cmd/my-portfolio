# BASAVARAJ — Developer Portfolio

Personal portfolio website for **Basavaraj B Gowda** — B.Tech Computer Science Engineering (Artificial Intelligence & Machine Learning) student at REVA University.

## How to Customize Your Portfolio

All personal data lives in one central file:

- **`src/data/portfolioData.ts`**:
  - `brand` & `about`: Personal headline, bio paragraphs, college, and focus areas.
  - `socials`: Add your real `github` and `linkedin` URLs.
  - `journey` & `education`: Update academic timeframes, institutions, and milestones.
  - `technicalSkills`: Add/edit skills or optionally set `manualLevel` (0–100) if you want a progress bar.
  - `projects`: Update `Job Seeker`, `MatchDay Booking`, or add new projects with `githubUrl`, `liveDemoUrl`, and full `caseStudy` details.
  - `certificates` & `events`: Add your real certificates, workshops, and hackathons.
  - `achievements`: Update or expand your sports and academic honors.
  - `resume`: Place your PDF inside `public/Basavaraj_Resume.pdf` and set `resume.pdfUrl = '/Basavaraj_Resume.pdf'`.
  - `contact`: Set `contact.formEndpoint` to a Formspree/Web3Forms URL (or your own backend API) to enable live form submissions.

- **`src/styles/themes.ts` & `src/index.css`**:
  - Customize the three theme presets (`Obsidian Emerald`, `Midnight Violet`, `Pearl Light`) and Three.js sculpture lighting colors.

## Scripts

```bash
npm install
npm run dev
npm run lint
npm run build
```

Deploy the generated `dist/` directory to Vercel, Netlify, Cloudflare Pages, or GitHub Pages.
