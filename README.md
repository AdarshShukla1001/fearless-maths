# FearLess Maths

Landing page, playground, booking form and a 2-minute maths story that parents draw. Next.js, React Three Fiber, no database.

- `npm run dev` to work, `npm run build && npm start` to run for real, `npm test` for the booking and story rules.
- `config/site.ts`: domain, WhatsApp number, tutor name. Search engines stay blocked until `url` is set.
- `content/landing.ts`: every word on the landing page.
- `components/three/gappu.ts`: Gappu, his moods and moves. `build*.ts` are the scenes he appears in.
- `lib/story.ts`: the rules behind the maths story. `components/story/`: the five interactions.
- `components/toys/`: the five playground toys.
- `public/scenes/*.webp`: stills of every scene state, shown first and on devices that cannot run 3D. Re-render them if a scene changes.
- `npm run build` with `PAGES=1 BASE_PATH=/fearless-maths` writes plain files to `out/`. GitHub Actions does this on every push to `main`.
