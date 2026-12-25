# multAI website:

The showcase site of [multAI](https://github.com/MicroClub-USTHB/multAI), the open source event photo
platform of Micro Club USTHB.

It is a static one-page site, coded from the Figma file
[multAI — Open source showcase](https://www.figma.com/design/HoAQVCPwHQFxKXOF1cf06F). The desktop layout
follows the 1440 px frame of the design. Below 1280 px the sections reflow for tablets and phones.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # static files in dist/
npm run preview    # serve dist/
```

## Image

Every push to `main` builds `ghcr.io/ademboukabes/multai-site:latest` (nginx serving `dist/`).
Run it with:

```bash
docker run --rm -p 127.0.0.1:8080:80 ghcr.io/ademboukabes/multai-site:latest
```

## Where things are

| Path | What |
|---|---|
| `src/styles/tokens.css` | colours, radii, shadows and text styles, the same as the Figma variables and styles |
| `src/brand/` | logo, mascot and the Lucide icons used by the multAI apps |
| `src/components/` | button, pill, feature card, step, tech chip, section header |
| `src/sections/` | one file per section of the page, in page order in `src/App.tsx` |
| `src/links.ts` | every outbound link (repository, app, docs) |

Fonts are Plus Jakarta Sans (headings), DM Sans (text) and JetBrains Mono (code), bundled with Fontsource.
The photo tiles are colour placeholders: the site never shows a real member.
