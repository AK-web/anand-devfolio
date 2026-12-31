# Anand Kanti | Engineering portfolio

A responsive, animated portfolio for Anand Kanti, highlighting his international banking, Java backend, React, development-to-deployment lifecycle and ongoing AI learning. Built with React, Vite and CSS. A persistent light/dark theme toggle adapts to your chosen appearance. Social links and verified public project repositories are included. The interactive hero switches between an illustrative UI and system architecture; experience cards disclose contributions, and skill tabs demonstrate frontend state management. Project diagrams are illustrative concepts, not actual employer screenshots.

## Run locally

Requires Node.js 22 or a compatible modern Node version.

```sh
npm ci
npm run dev
```

## Build and preview

```sh
npm run build
npm run preview
```

## Deploy to GitHub Pages

1. Create a new GitHub repository, e.g. `portfolio`.
2. Copy or extract this project's files into the repository, preserving the hidden `.github` directory. Commit all source files including `package-lock.json`.
3. Push to the `main` branch. In GitHub repository Settings → Pages, select **GitHub Actions** as the source. Run the included **Deploy React portfolio to GitHub Pages** workflow from Actions if it didn't run automatically.
4. The deployment workflow reports the public Pages URL. For a project site it normally has the form `https://USERNAME.github.io/portfolio/`.

Vite uses a relative asset base, so both project and account Pages sites work.

## Customize before publishing

- Edit the experience, skills and contact information in `src/main.jsx`.
- Edit colors, typography and motion in `src/styles.css`.
- Review professional details, employer names, project descriptions, metrics and email address before making the site public. No phone number or private résumé document is included.
- Replace the email if you prefer a dedicated public contact address.

The page uses Google Fonts with system-font fallbacks. The portfolio is static, with no tracking, external data APIs, server, or required secrets.
