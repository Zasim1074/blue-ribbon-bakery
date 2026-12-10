# Blue Ribbon Bakery

Responsive bakery storefront built with Next.js.

## Local development

```sh
npm ci
npm run dev
```

## Production

```sh
npm run build
npm run start
```

Netlify is configured to build the Next.js app with Node.js 22. Pushing to
`main` triggers a production deploy when this repository is connected to a
Netlify site.

## Project structure

- `app/` contains the Next.js page, layout, and styles.
- `components/` contains reusable storefront sections and controls.
- `data/site.js` contains the bakery details, product catalogue, collections, and main page content.
- `hooks/` contains storefront state, navigation, dialog, and motion behavior.
- `lib/storefront.js` contains shared formatting and navigation helpers.
- `public/images/` contains site images.

Edit `data/site.js` to update the catalogue and main bakery information. Interface and checkout labels remain alongside their components.

The canonical URL defaults to `https://blue-ribbon-bakery.vercel.app`. Set `NEXT_PUBLIC_SITE_URL` when deploying to a different production domain.
