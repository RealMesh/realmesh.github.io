# realmesh.github.io

The RealMesh landing page: https://realmesh.github.io/ (Serbian at `/`, English at `/en/`).

Built with [Astro](https://astro.build) as a static site, no UI framework.
All text lives in `src/i18n.ts`, in both languages.

## Develop

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # output in dist/
```

Node 22.23.4 or newer.

## Deploy

`.github/workflows/deploy.yml` builds the site and publishes it on GitHub Pages
on every push to `main`. One-time setup in the repository settings:
Settings > Pages > Source: **GitHub Actions**.

## Related

- Firmware and web flasher: https://github.com/RealMesh/RealMesh-Firmware
  (the flasher is published from that repo at https://realmesh.github.io/RealMesh-Firmware/)
- App: https://github.com/RealMesh/RealMesh-Mobile
