
# Somanath Reddy’s portfolio

A React, TypeScript, and Vite portfolio with a procedural canvas scene, scroll-linked motion, and interactive case studies.

Vite 7 requires Node.js 20.19+ on the 20.x line, or Node.js 22.12 or newer.

```sh
npm install
npm run dev
```

- `npm run build` type-checks and writes the production site to `dist/`.
- `npm run lint` checks the TypeScript and configuration files.
- `npm run preview` serves the production build locally.
- Edit `src/data/portfolio.ts` to update the bio, case studies, roles, skills, or links.

The site uses locally bundled fonts and art. The case study interfaces are coded demonstrations with sample data. The system motion preference and the manual HUD setting both support a static layout. The palette opens with Cmd+K or Ctrl+K.

## Contact form

Configure the following values in a local `.env` file and in the deployment environment.

```dotenv
VITE_APP_EMAILJS_SERVICE_ID=
VITE_APP_EMAILJS_TEMPLATE_ID=
VITE_APP_EMAILJS_PUBLIC_KEY=
```

Set the recipient directly in the EmailJS template’s **To Email** field. The form sends only `from_name`, `from_email`, `reply_to`, `to_name`, and `message`. LinkedIn is available as a contact alternative.

If EmailJS reports an invalid Gmail grant, reconnect the Gmail account in **Email Services**.

## Hero artwork

Generated with the built-in ImageGen tool and served as responsive WebP files in `public/assets/`.

> Stylized concept art for a creative software engineer portfolio. A single suspended open torus knot, built from precision-folded obsidian glass ribbons and smoky beveled chrome, in a seamless #050507 studio void. Tight directional lime #C8FF00 rim light traces selected edges, a little muted silver and deep indigo reflection, physically plausible dark reflection and crisp edge definition. Sculptural and restrained, like a high-end industrial design editorial. Center the object in a square frame, full form in view with 13% black margin, no pedestal, no stars, no particles, no typography, no watermark. The sculpture should read clearly at small sizes.

## Portrait cutout

The hero uses `public/assets/somanath-portrait-cutout.webp`, created with built-in ImageGen from `src/assets/me2.jpeg`.

> Background extraction only for the attached original photograph. Return a precise, faithful cutout of the same man as a PNG with genuine transparency (empty alpha outside him). Preserve the exact source facial features, expression, head angle, skin tone and lighting, glasses, hair silhouette including wisps, pose, shirt, and framing. Do not retouch, redraw, beautify, stylize, relight, recolor, reposition, or extrapolate any of the person. Keep the same square composition and the same lower crop through the black shirt; retain the entire visible left shoulder and right arm within the cutout. Remove all trees, night sky, poles, lamps, pavement, vehicles and every other background pixel. The cutout will sit on a dark website, so keep clean natural edge detail with no white fringe, outline, shadow, glow, checkerboard pattern or replacement background. Deliver only the person and real alpha.
