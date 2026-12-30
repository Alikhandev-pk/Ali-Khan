# Asset sources

## Hero portrait
`public/images/ali-khan-hero.png` is Ali Khan's own uploaded image, copied byte-for-byte (not edited or regenerated).
Next.js resizes and converts it for each screen at request time.

## Social sharing image
`public/og-image.png` (1200×630) combines the hero portrait (scaled only) with the site name and role.

## Photos (illustrative, replaceable)
Stock photos from Unsplash (free to use under https://unsplash.com/license). They are placeholders and do
**not** show Ali Khan's real projects, clients, workspace or equipment. Saved at 2400px wide as WebP in
`public/images/photos/`; Next.js serves smaller sizes automatically.

| File | Shows | Unsplash photo ID |
| --- | --- | --- |
| service-websites | Two developers working at computers in a bright office | photo-1551434678-e076c223a692 |
| service-frontend | A website design on a monitor, tablet and phone | photo-1547658719-da2b51169166 |
| service-optimization | Laptop showing an analytics dashboard | photo-1504868584819-f8e8b4b6d7e3 |
| process-discover | User-flow diagram on a wall | photo-1531403009284-440f080d1e12 |
| process-plan | Hand-drawn wireframes | photo-1522542550221-31fd19575a2d |
| process-develop | Laptop with code beside a plant | photo-1587620962725-abab7fe55159 |
| process-launch | Phone home screen with apps | photo-1512941937669-90a1b58e7e9c |

Full URL pattern: `https://images.unsplash.com/<photo ID>`

## Fonts (in `app/fonts/`, loaded with `next/font/local`)
- `anton-latin.woff2` — Anton (SIL Open Font License, see `anton-OFL.txt`)
- `dm-sans-latin.woff2` — DM Sans, variable 400–700 (SIL Open Font License, see `dm-sans-OFL.txt`)

## Ali's photo
`public/images/ali-khan-web-developer-peshawar.jpg` is Ali Khan's own photo (hero, About Me, Contact and the share image `public/og-image.png`), saved from the original at JPEG quality 92.

## Favicon and app icons
`public/favicon.ico` (16, 32, 48 and 96px), `public/icon-*.png` and `public/apple-touch-icon.png` are crops of Ali's photo above: a tight crop centred on the face, slightly brightened so it reads at small sizes, not retouched. The favicons are circles on a transparent background. The Apple icon is a full square because iOS rounds the corners itself. Keep these file names, since Google needs a stable favicon address.

## Client work (real projects)
| File | Shows |
| --- | --- |
| work/siccotel-full-page.webp | Full home page of siccotel.com |
| work/visa-consultancy-full-page.webp | Full home page of visa-consultancy.com |
| work/zindabad-electronics-full-page.webp | Full home page of zindabadelectronics.com |

## Google Search Console
`public/google4b057c22fdaaadd4.html` is the ownership-verification file, kept exactly as downloaded. Do not edit or delete it.

## Bing Webmaster Tools
`public/BingSiteAuth.xml` is the ownership-verification file, kept exactly as downloaded. Do not edit or delete it.
