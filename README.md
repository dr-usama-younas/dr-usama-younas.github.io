# Dr. Usama Younas: child specialist and vaccination centre

The website of Dr. Usama Younas (MBBS, FCPS), child specialist, Block C, Bahria Orchard, Lahore.

**Live at https://drusamayounas.com**

## Publishing

Every push to `main` publishes the site by itself (`.github/workflows/deploy.yml`): it checks the code,
builds the pages with the address set under **Settings > Pages**, verifies the result
(`tools/verify-dist.mjs`) and only then deploys. A run that fails leaves the live site as it was.
A run can also be started by hand in the **Actions** tab.

## Changing the clinic's details

Phone, address, hours, fees, rating, the vaccine schedule, the illness guides and the questions are all
in one file, [`src/lib/practice.ts`](src/lib/practice.ts). Edit it there, push, and every page, the search
data and the files for AI agents follow.

Medical text should be checked by the doctor before it is published.

## Running it on your computer

Needs Node.js 22.22 or newer and pnpm.

```bash
pnpm install
pnpm dev        # work on it
pnpm build      # the finished site, in dist/
pnpm preview    # look at the finished site
pnpm lint
```

## Where things are

| Path | What it holds |
|---|---|
| `src/pages/` | one file per page |
| `src/components/site/` | the clinic's own sections (top of the home page, booking form, vaccine journey, map card) |
| `src/components/art/` | the hand-drawn icons and pictures |
| `public/` | photographs, icons, the install manifest and the offline worker |
| `tools/agent-files.mjs` | writes `llms.txt`, `llms-full.txt`, `clinic.json` and a text copy of each page |
| `tools/make-icons.mjs` | redraws every icon |
| `tools/make-qr.mjs` | redraws the map QR code after the map link changes |

Stack: Vite, React, TypeScript and Tailwind, prerendered to plain HTML for each page.
