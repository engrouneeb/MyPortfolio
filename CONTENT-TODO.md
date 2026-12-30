# Content checklist

Search the code for `TODO(Ouneeb)` to find every spot. All edits are in `src/data/`.

## Screenshots

Real screenshots are already in place for **Calimatic LMS, the white-label apps (Smavy, CodeHero), Sciensus InTouch, Guardian MD, Daily Deen (App Store + Figma), Festive (from Figma)** and website captures for **CPR Enroll and Klinikya**.

Still placeholders (grey dashed SVG) in `public/images/projects/`:

| Project | What to add | Why it is missing |
|---|---|---|
| Loanly Ledger | `loanlyledger-1.jpg`, `loanlyledger-2.jpg` | No listing found under that name |

Tip: if any of these are on the stores, send me the link and I can pull the screenshots the same way.

Then update the `images` array of that project in `src/data/projects.ts` (change `.svg` to `.jpg`).

## Project details still drafted from the name only

CPR Enroll (dates, stack, store links), Klinikya (dates, store links: the Google Play listing was removed in Dec 2024 and no App Store listing was found), Festive (store links once published; dates and details now from the CV), Daily Deen (start date and exact role; the rest comes from the live store listing), Loanly Ledger. Edit `summary`, `role`, `features`, `period`, `links` in `src/data/projects.ts`. Remove `draft: true` when done.

## About page

- Counters (`profile.stats`): 7 years, 15 apps, 350 reputation.
- Freelance entry dates and client names (`resume.ts`).
- Skill percentages (`resume.ts`).
- Certifications: add entries to `education` in `resume.ts`.
- Done 2026-12-29: the new CV (no CNIC, date of birth or phone) is `public/Ouneeb_CV.pdf` and the Download Resume button points to it. The old CV at engrouneeb.github.io/MyResume still shows the CNIC and date of birth: delete it from that repo.

## Contact

- Click the FormSubmit activation link after the first test submission.
- Phone, email, socials: `src/data/profile.ts`.

## Klinikya note

The app is by Klinikya Teknoloji AS, Izmir, Turkey. Its Google Play listing (com.klinikya) was removed on 2024-12-20 and no App Store listing is live, so the card uses captures of klinikya.com. If you have old store screenshots or an APK, send them and I will swap them in.

## Daily Deen note

Live listing found: App Store id 6801622303 (seller Burim Farizi, released 2026-09-25, version 1.0.14 on 2026-11-09) and Google Play package `com.dailydeen.mobileapp`. The card uses the store screenshots plus audio player, quiz, flashcard and hadith screens cropped from the Figma file.

## Your photos

All page images are now your own photos (composed on 2026-12-03):

- `public/images/bg/hero-1.jpg` - the office photo with your three portraits on the wall (home slide 1, About header). `hero-gallery.jpg` is the alternative dark gallery-wall version, unused; point `heroSlides[0].bg` in `src/data/profile.ts` at it if you prefer that one.
- `public/images/bg/hero-2.jpg`, `hero-3.jpg`, `hero-4.jpg`, `hero-5.jpg` - photo faded into the dark theme (Projects, Contact / home section and Portfolio headers; home slides 3, 4 and 2)
- Service tiles on the home page now use project screenshots (Calimatic, CPR Enroll, Festive); change `image` in `services` in `src/data/profile.ts` to pick others
- `public/images/profile.png` - header avatar, About portrait and favicon

To swap any of them, replace the file with the same name (hero images 1920 wide, service tiles 3:2, profile 4:5 with the face in the top square).

## SAUFIK company portfolio (added 2026-12-03)

From `SAUFIK-Portfolio 2024.pdf`: descriptions and screenshots were merged into Calimatic LMS, Sciensus, CPR Enroll, Guardian MD, Klinikya and GoParent, and these mobile projects were added as new cards (role written as "Mobile developer ... as part of the SAUFIK team", dates TBC, please confirm): Calimatic Project Management, Projul, Simple Safety, Guardian LMS, Reid Health, PalletPal, Pinghub.

The 22 web-only projects from the same PDF were added on 2026-12-03 under a new "Web Apps" category (role written as "Full-stack developer (.NET Core API + Angular front end), as part of the SAUFIK team", dates TBC, tags .NET Core / Angular / SQL Server plus AWS or Azure as shown in the PDF; please correct any you did not work on, or remove them): Lead Perfection, Simplibuy, Cream Soda, Coursatik LMS, Nexgen Tutoring, EMR, Gole Solutions, Zitter, Dental On Demand, Compliance Studio, Experisphere, AVD, E-Metals, Anvizent, EzWay Houses, ShowOff, Fynd, Nectrus, Voicy, Sonnet CRM, TravelGny, Dine Connect. Each card has one 800x530 crop of its PDF page (`public/images/projects/<slug>-1.jpg`).

The static HTML copy (`ouneeb_portfolio`) has the new images but not the new project sections.

## Colour themes (added 2026-12-30)

- **Classic**: dark grey and yellow, the original look. This is the default.
- **Cobalt**: graphite backgrounds, stone text and cobalt blue accents.

Preview in a browser by adding `?theme=cobalt` or `?theme=classic` to any page URL; the choice is remembered in that browser.
To make Cobalt the default for everyone, set the environment variable `NEXT_PUBLIC_THEME=cobalt` when building (Vercel: Project Settings > Environment Variables).
The cobalt stylesheet `public/css/theme-cobalt.css` is generated from the template CSS: after changing colours in the template files, run `node scripts/theme-cobalt/gen.mjs`. Hand-tuned rules go in `scripts/theme-cobalt/manual.css`.
