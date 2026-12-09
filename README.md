# Blue Ribbon Bakery — Demo

A responsive Next.js storefront concept for Blue Ribbon Bakery, Daryaganj, Old Delhi.

## Run locally

    npm install
    npm run dev

## Checks

    npm run lint
    npm run build
    npm run test:smoke
    npm run test:mobile

## Experience

- Scroll-scrubbed 3D parallax: headline and cake move in opposing directions, with a directional orbit around the original cake photograph
- Responsive story, product counter, order slip and visit sections
- Product quick-view dialog with four close-up crops per item, custom request notes, quantity control and WhatsApp enquiry
- Cart image-flight animation and animated quantity feedback
- Reduced-motion support and mobile layout

## Photography and product facts

The product photographs and their gallery crops are based on the bakery reference photographs in public/images. Each four-image gallery is made from crops of the corresponding original photograph; these are not four separately shot angles. The clean storefront image is an AI-assisted enhancement based on the bakery reference photo. Verify the signage and image with the bakery owner before public commercial use.

The bakery has not supplied verified ingredient lists, allergen information, prices, tasting notes or customer reviews for this demo. The product dialog clearly asks customers to confirm these details directly rather than inventing them.

## Netlify

The project is configured for Netlify's automatic Next.js runtime. Run netlify deploy for a draft deploy or netlify deploy --prod after linking the site.
