# Aditya Kumar Sahu - Frontend Portfolio

Responsive React portfolio with professional experience, skills, project contributions, freelance services, a filterable gallery, and a Firebase contact form.

## Run locally

Requirements: Node.js and npm.

```sh
npm ci
npm start
```

## Production build

```sh
node node_modules/react-scripts/bin/react-scripts.js build
```

Static production files are written to `build/`.

## Tests

```sh
npm test -- --watchAll=false --runInBand
```

Contact form tests mock Firebase and never send real messages.

## Update content

- `src/data/portfolioData.js`: profile, skills, experience, projects, services, gallery cards, and contact links.
- `src/components/sections/`: section layouts and styles.
- `src/components/layout/Navbar/`: full-width navigation, mobile flip menu, and scroll appearance.
- `src/components/common/SectionNavigation/`: right-side section shortcuts.
- `src/App.css`: shared theme colors and spacing.
- `src/assets/images/Aditya Kumar Sahu.pdf`: downloadable resume.
- `public/index.html` and `public/manifest.json`: page title, description, and app metadata.

Project images are representative illustrations, not product screenshots. Work experience and project contributions are based on the supplied resume.

The contact form uses the existing Firebase project configured in `src/firebase.js`. Its production behavior depends on that project's Firestore availability and access rules; live submissions are not performed during verification.
