# VeyraMind real estate

Responsive React and Vite website for exploring homes, viewing property details, saving favorites, and requesting a visit.

## Development

```bash
npm ci
npm run dev
```

## Production build

```bash
npm run build
```

The GitHub Actions workflow checks pull requests and deploys `main` to GitHub Pages. The Pages build uses `/veyramind-real-estate/` as its base path. Property data is illustrative, and inquiry forms currently show a local confirmation instead of sending to a backend.
