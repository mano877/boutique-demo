# MAISONÉ (Demo)

A responsive online store for a minimalist fashion label, built as a portfolio piece by EB Web Studio.

> **This is a demo.** MAISONÉ is a fictional brand. Products, prices, contact details and social links are placeholders. The newsletter form checks its field and shows a confirmation, but nothing is sent. Checkout stops at a notice: no order is placed and no payment is taken.

## Features

- **Homepage**: full-width hero, three collections, new arrivals, the brand story, a magazine feature and a newsletter.
- **Shop**: 39 products across women, men, kids and three collections. Filter by department, category and colour, and sort by price or newest. Filters are kept in the URL.
- **Kids**: 12 pieces, browsed by girls, boys, baby and toddler, everyday essentials or occasion wear. Children's sizes run 2Y to 10Y and baby sizes 3M to 24M, each with its own size chart.
- **Product pages**: photo gallery, colour, size, quantity, size guide in centimetres or inches, details and care, and related pieces.
- **Cart drawer, quick add and wishlist**: saved in `localStorage`.
- **Search**: results as you type, with common synonyms.
- **About**, **care** (shipping, returns, sizing, garment care, contact) and 404 pages.
- Keyboard-friendly menus and dialogs, and motion that respects the visitor's reduced-motion setting.

## Tech stack

React 19 · TypeScript · Vite · Tailwind CSS v4 · React Router 7 · lucide-react · Vitest + Testing Library. Fonts (Libre Caslon Display and Instrument Sans) are bundled through `@fontsource`.

## Getting started

```bash
npm install
npm run dev        # http://localhost:5184
npm test           # unit and component tests
npm run build      # type-check and production build to dist/
```

## Project structure

```
src/
  config/site.ts   Brand name, navigation and placeholder contact details
  data/            Typed catalogue and helpers
  components/      Reusable UI
  context/         Cart, wishlist and notifications
  lib/             Filtering, search, formatting and storage
  pages/           Route pages
  test/            Vitest suite
```

## Customising

- **Brand and contact details**: `src/config/site.ts`, plus the title and description in `index.html`. Some page copy also mentions the brand.
- **Colours and fonts**: the `@theme` block in `src/index.css`.
- **Products**: `src/data/catalog.ts` for women and men, `src/data/kids.ts` for kids. Sizes and departments are in `src/data/types.ts`. Each image needs `name.webp` and a smaller `name-sm.webp` in `public/images/`.
- **Colour photography**: each piece is photographed in its first colour only. Choosing another colour changes the order, not the photo, and the product page says so.
- **Checkout and newsletter**: connect them in `CartDrawer.tsx` and `Footer.tsx`.

## Image credits

Photography is from [Unsplash](https://unsplash.com), used under the [Unsplash License](https://unsplash.com/license), then cropped, colour graded and converted to WebP. The hero background was extended, and a small emblem was retouched out of `hugo-shirt`. The photographers, models and items shown have no connection to this demo. Sources are at `https://images.unsplash.com/photo-<id>`.

| File | Unsplash photo |
| --- | --- |
| alba-coat | 1539533018447-63fcce2678e3 |
| sienne-coat, noor-roll-neck, hero, hero-tall | 1608748010899-18f300247112 |
| odile-dress, city | 1618244972963-dbee1a7edc95 |
| ivoire-jacket | 1571513722275-4b41940f54b8 |
| celeste-blouse, everyday | 1603344797033-f0f4f587ab60 |
| margaux-blouse | 1608234807905-4466023792f5 |
| margaux-blouse (photo 2) | 1583846783214-7229a91b20ed |
| elin-vest | 1624206112918-f140f087f9b5 |
| lune-trouser | 1517445312882-bc9910d016b7 |
| talia-trouser, essentials | 1614251055880-ee96e4803393 |
| solene-dress | 1617019114583-affb34d1b3cd |
| greta-dress | 1601762603339-fd61e28b698a |
| ines-knit | 1574201635302-388dd92a4c3f |
| blanche-blazer | 1632149877166-f75d49000351 |
| vera-trouser | 1614786269829-d24616faf56d |
| auden-overcoat, emil-roll-neck | 1619603364904-c0498317e145 |
| theo-coat, stone | 1552374196-1ab2a1c593e8 |
| marlo-shirt | 1593757147298-e064ed1419e5 |
| jonah-roll-neck | 1521119989659-a83eee488004 |
| lucien-jacket | 1610652492500-ded49ceeb378 |
| dorian-jacket | 1617127365659-c47fa864d8bc |
| dorian-jacket (photo 2), dorian-trouser | 1618886614638-80e3c103d31a |
| fenn-parka | 1548883354-94bcfe321cbb |
| reid-bomber | 1591047139829-d91aecb6caea |
| cole-chino | 1473966968600-fa801b869a1a |
| hugo-shirt | 1621072156002-e2fccdc0b176 |
| statement | 1613915617430-8ab0fd7c6baf |
| rack | 1558769132-cb1aea458c5e |
| light | 1526413232644-8a40f03cc03b |
| circle | 1488161628813-04466f872be2 |
| boutique | 1603400521630-9f2de124b33b |
| linen | 1611042553365-9b101441c135 |

### Kids

From Unsplash and [Pexels](https://www.pexels.com) ([Pexels License](https://www.pexels.com/license/)), cropped and colour graded to match. The `flora-dress` was recoloured from red to rust, and a small emblem was retouched out of `basil-cardigan`. The children shown have no connection to this demo.

| File | Source |
| --- | --- |
| ourson-suit | [Unsplash 1522771930-78848d9293e8](https://images.unsplash.com/photo-1522771930-78848d9293e8) |
| pippa-dungaree | [Unsplash 1632337948797-ba161d29532b](https://images.unsplash.com/photo-1632337948797-ba161d29532b) |
| flora-dress | [Unsplash 1578897367107-2828e351c8a8](https://images.unsplash.com/photo-1578897367107-2828e351c8a8) |
| remy-bomber | [Unsplash 1503919005314-30d93d07d823](https://images.unsplash.com/photo-1503919005314-30d93d07d823) |
| otis-waistcoat | [Unsplash 1485546246426-74dc88dec4d9](https://images.unsplash.com/photo-1485546246426-74dc88dec4d9) |
| basil-cardigan | [Unsplash 1519238263530-99bdd11df2ea](https://images.unsplash.com/photo-1519238263530-99bdd11df2ea) |
| nino-romper | [Pexels 28259754](https://www.pexels.com/photo/28259754/) |
| kids (page banner) | [Pexels 28259743](https://www.pexels.com/photo/28259743/) |
| celia-dress | [Pexels 28237360](https://www.pexels.com/photo/28237360/) |
| romy-trench, kids-trench | [Pexels 29389008](https://www.pexels.com/photo/29389008/) |
| mina-smock | [Pexels 6182753](https://www.pexels.com/photo/6182753/) |
| lou-trouser | [Pexels 30683064](https://www.pexels.com/photo/30683064/) |
| jules-dungaree | [Pexels 6607473](https://www.pexels.com/photo/6607473/) |

## Deploying

Build with `npm run build` and host `dist/` on any static host. Unknown paths must serve `index.html`; `vercel.json` already does this on Vercel.
