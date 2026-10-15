# Harvard EESA site (sample)

A first website for Harvard's Eritrean and Ethiopian Students Association.
Next.js 16 static export, Tailwind v4, GSAP + ScrollTrigger, Lenis, Motion, Phosphor icons, Noto Sans Ethiopic.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in out/
```

## What is on the page

- Opening sequence: ሰላም (selam) between two tibeb bands, once per session.
- Rotating welcome in Amharic, Tigrinya, and English.
- Ethio-Jazz Soirée told as a sticky stack of scenes.
- Coffee ceremony rounds (Abol/Awel, Tona/Kale'ay, Bereka) with a cup that changes strength.
- Live calendar: today's Ethiopian date (with Ge'ez numerals) and countdowns to Enkutatash, Meskel, Genna, Timket, Adwa, and Eritrean Independence Day.
- Fidel explorer: pick a letter to see its seven vowel forms.
- ⌘K / Ctrl K quick-find; section nav highlights where you are.

## Before this goes live

- Photos are Wikimedia Commons samples (credited in the footer). Replace them with EESA's own photos in `public/img/`.
- Only three officers are listed (from The Crimson, Nov 2025). Add the full board in `lib/content.ts`.
- Member and officer counts come from the SOCO page and may be out of date.
- Have a native speaker check the Amharic and Tigrinya strings in `components/home/hero.tsx` and `lib/`.
