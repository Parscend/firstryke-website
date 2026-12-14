# Firstryke website

Static site for firstryke.com, built with [Astro](https://astro.build).

- `src/pages`: home, contact, 404
- `src/components`, `src/layouts`, `src/styles`: shared UI
- `public/`: static files (CNAME, robots.txt, llms.txt, images)
- `design-assets/`: source artwork, not shipped

```
npm install
npm run dev      # local preview
npm run build    # outputs to dist/
```

The RFQ form posts to a Google Apps Script web app that forwards submissions to the sourcing mailbox.
