# Center for Quantum Communication and Computing — SRMIST

A React-based public research and laboratory portal for the Center for Quantum Communication and Computing at SRM Institute of Science and Technology, Kattankulathur.

## Design direction

The portal uses a futuristic research aesthetic: deep-space navy surfaces, cyan quantum accents, subtle glass panels, responsive layouts and CSS-based quantum communication visuals. Existing laboratory content, faculty profiles, equipment information, photographs, events and collaboration records are retained.

## Existing portal sections

- Home and quantum communication visualisation
- About the laboratory
- Research and development projects
- Laboratory equipment
- Subjects and curriculum
- Faculty
- Events and gallery
- Achievements and industrial visits
- MoUs and collaborations
- Quantum Club
- Contact and location

## Technology

- React 19
- Vite 8
- React Router 7
- Tailwind CSS 4
- CSS animations and responsive layouts

## Local development

Use Node.js 22 or a compatible supported version.

```bash
npm ci
npm run dev
```

## Quality checks

```bash
npm run lint
npm run build
```

## Deployment

### Vercel

The Vercel build uses the domain root:

```bash
npm run build
```

The included `vercel.json` rewrite supports client-side React Router URLs. Connect the GitHub repository to Vercel and use the repository root as the project root.

### GitHub Pages

GitHub Pages uses the repository sub-path `/qcc_website/`:

```bash
npm run build:github-pages
```

The GitHub Actions workflow builds the site, creates a `404.html` SPA fallback and deploys the artifact when changes reach `main`. In repository Settings → Pages, select **GitHub Actions** as the build and deployment source.

## Notes

- The interactive Alice/Bob quantum channel is an educational visualisation, not a hardware-connected QKD implementation.
- Keep project statuses, staff details, statistics, partner names and contact information accurate and institutionally approved.
- Do not commit API keys, passwords, private credentials or other secrets.
