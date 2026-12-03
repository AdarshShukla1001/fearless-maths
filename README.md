# FearLess Maths

Landing page, playground, booking form and a sample test paper parents can tap, and a five-level maths game for Class 5 to 10. Next.js, React Three Fiber, no database.

- `npm run dev` to work, `npm run build && npm start` to run for real, `npm test` for the booking and game rules.
- `config/site.ts`: domain, whether the booking form shows, tutor name. Bookings go to Netlify Forms (`public/__forms.html` declares the fields); the inboxes that get them are set in the Netlify dashboard. Search engines stay blocked until `url` is set.
- `content/landing.ts`: every word on the landing page.
- `components/three/gappu.ts`: Gappu, his moods and moves. `build*.ts` are the scenes he appears in.
- `lib/game.ts`: the exercises for each class. `components/game/`: the game and its boards. `lib/papers.ts`: the sample papers in the hero.
- `public/scenes/*.webp`: stills of every scene state, shown first and on devices that cannot run 3D. Re-render them if a scene changes.
- `npm run build` with `PAGES=1 BASE_PATH=/fearless-maths` writes plain files to `out/`. GitHub Actions does this on every push to `main`.
