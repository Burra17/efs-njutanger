# Specifikation – EFS Njutånger

Låst specifikation för MVP, framtagen i planeringen inför projektstart (december 2026). Ändringar i omfattning beslutas innan de byggs och förs in här.

## Syfte

En varm, välkomnande, snabb och lättläst hemsida för församlingen. Mobil först, hög kontrast och tydlig information om gudstjänster, kalender, verksamhet, församlingen och hur man hittar hit.

Innehållet redigeras av en icke-teknisk redaktör i Sanity Studio. Redaktören ska kunna ändra texter, bilder och kalender utan att kunna påverka designen. Ingen egen backend eller databas.

## Omfattning (MVP)

- **Startsida** som scrollar: Hero → Kommande i kalendern (de 3 närmaste tillfällena) → Vår verksamhet → Om oss → footer med kontakt och Hitta hit.
- **`/kalender`**: alla kommande tillfällen grupperade per månad. Återkommande verksamhet räknas ut 3 månader framåt. Enskilda händelser visas oavsett hur långt fram de ligger.
- **Meny:** ankarlänkar på startsidan (Hem, Verksamhet, Om oss, Kontakt). Kalender länkar till `/kalender`.
- Bara svenska.
- Facebook länkas i footern.
- **Karta:** statisk kartbild från OpenStreetMap med en markör och källhänvisningen "© OpenStreetMap-bidragsgivare", plus knapparna "Öppna i Google Maps" och "Öppna i Apple Kartor". Ingen inbäddad karta och inga cookies. Bilden (`src/assets/hitta-hit-karta.png`) är skapad en gång av OSM-rutor på zoomnivå 16, centrerad på Njutångersvägen 30 (61,61239° N, 17,05076° E). Den görs om bara om adressen ändras, och då uppdateras även alt-texten i `src/components/site-footer.tsx`.
- **Tillgänglighet:** WCAG 2.1 AA är definition of done för varje UI-issue.

### Inte i MVP

Kontaktformulär, YouTube eller livesändning, Swish och gåvor (redaktören tillfrågas), nyheter, förhandsgranskning i Studion och bilder på händelser.

## Sanity och redigering

- **Studio** på `/admin`. Ingen synlig länk på sajten. Inloggning via Sanity, till exempel med Google eller GitHub. Redaktörer: utvecklaren och redaktören.
- **Fast struktur**, ingen sidbyggare. Rich text bara i Om oss, och då begränsad till fetstil, kursiv, länk och punktlista.
- **Studio-struktur på svenska:** Startsida · Kalender · Verksamheter · Inställningar. Varje fält har en svensk beskrivning.

### Dokumenttyper

| Typ                        | Innehåll                                                                                                                                       |
| -------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| `siteSettings` (singleton) | Adress, e-post, telefon, Facebook-URL, standardvärden för SEO. Länkarna till Google Maps och Apple Kartor byggs från adressen.                 |
| `homePage` (singleton)     | Hero (etikett, rubrik, ingress, bild\*), introtext för kalendern, introtext för verksamhet, Om oss (brödtext, citat, bild\*), valfria SEO-fält |
| `activity`                 | Titel, kort text, ikon (fast lista om 7, se `src/lib/activity-icons.ts`), sortering med drag-and-drop via `@sanity/orderable-document-list`    |
| `event`                    | Titel, beskrivning (max ~200 tecken), plats (förifylld "EFS-gården, Njutånger"), datum, starttid, valfri sluttid                               |
| `recurringEvent`           | Som `event` plus veckodag, startdatum, slutdatum och inställda datum                                                                           |

\* Obligatoriskt fält, med alt-text.

### Kalenderregler

- En enskild händelse med **samma datum och starttid** som ett återkommande tillfälle ersätter det tillfället.
- Datum och tider sparas som lokal svensk tid (strängar som `"2026-12-20"` och `"11:00"`), inte UTC. Logiken räknar i Europe/Stockholm.
- Återkommande verksamhet sker varje vecka. Det som sker mer sällan läggs in som enskilda händelser. Första tillfället är den första valda veckodagen från och med startdatumet. Slutdatumet är valfritt och räknas med.
- Tider väljs i en lista med kvartssteg från 06:00 till 23:45. Sluttiden måste vara efter starttiden, så händelser över midnatt anges utan sluttid.
- Ett inställt datum måste vara rätt veckodag och ligga inom perioden.
- Passerade händelser döljs på sajten men raderas inte. Studion visar dem i en egen vy, Tidigare händelser.

### Hårdkodat

Överrubriker, sektionsrubriker, meny, knapptexter och loggan.

### Publicering

En Sanity-webhook revaliderar berörda sidor direkt vid publicering. Sidorna revalideras dessutom automatiskt varje timme, så att passerade händelser försvinner.

`cacheComponents` är på i `next.config.ts`. Datahämtningen cachas därför med `"use cache"`, `cacheTag` (som webhooken revaliderar) och `cacheLife` (timintervallet), inte med `export const revalidate`.

## Design

Designreferensen är previewn i [docs/design/preview.html](design/preview.html). Den styr utseende, avstånd och texter. Där previewn och SPEC skiljer sig gäller SPEC:

- "Visa hela kalendern" länkar till `/kalender` i stället för att fälla ut fler händelser.
- Ingen inloggningslänk och ingen admin-dialog.
- Hitta hit är en statisk kartbild från OpenStreetMap (se Omfattning) med två knappar, i stället för previewns rutnät. Ingen inbäddad karta.
- Copyright-raden är "© EFS Njutånger", utan årtal och utan texten "Förhandsvisning av hemsida".
- Bilderna laddas upp till Sanity. Ingen hotlinking från Unsplash.
- Heron har en mörkare overlay än previewn, så att texten klarar WCAG AA även mot en helt vit bild. Om Startsida inte är publicerad visas rubriken "EFS Njutånger" på mörkgrön bakgrund.
- Vår verksamhet visar högst tre kort per rad, och en rad som inte är full centreras. Ikonrutorna är varannan grön, varannan gul. Finns inga publicerade verksamheter döljs sektionen.
- Om oss döljs tills det finns en brödtext. Länkar i texten öppnas i samma flik, och citattecknen runt citatet läggs till i koden.
- Tomma kontaktfält döljs i footern. Om Inställningar inte är publicerad döljs hela kontaktlistan, Facebook-knappen och kartknapparna. Kartbilden visas ändå.

Övrigt:

- Färgpar som inte klarar WCAG AA-kontrast justeras, även om de kommer från previewn.
- Palett från previewn: `linen` `#FAF9F6`, `forest` `#2C4C3B` (light `#3A634D`, dark `#20382B`), `ochre` `#C89F5D` (soft `#FBF5EA`, text `#7C5821`), `charcoal` `#1F2937`. Paletten definieras i Tailwind v4 `@theme`, ovanpå Tailwinds standardpalett. Gråtoner och ljusgult tas från standardpaletten (`stone`, `amber`), precis som i previewn.
- Typsnitt: Lora för rubriker och Inter för brödtext, via `next/font/google`. Typsnitten hämtas vid bygget och serveras från sajtens egen domän, så besökarens webbläsare anropar aldrig Google.
- **Logga:** EFS-symbolen som inline-SVG med `currentColor`, mörkgrön i headern och vit i footern. EFS har godkänt att symbolen visas enfärgad. Komponenten `Logo` i `src/components/logo.tsx` är vektoriserad från den blå PNG:en i [docs/design/efs-logo.png](design/efs-logo.png), eftersom det inte fanns någon SVG.
- Favicon och delningsbild genereras via `icon.tsx` och `opengraph-image.tsx`.

## SEO och analys

Metadata per sida, `sitemap.ts`, `robots.ts` (blockerar `/admin`), JSON-LD (`Church` och `Event`) och Vercel Web Analytics. Inga cookies och ingen samtyckesbanner.

## Teknik

- Next.js (App Router), TypeScript (strict), Tailwind CSS v4, Sanity (gratisplan), Vercel (Hobby; villkoren ses över före lansering).
- pnpm och Node 24 LTS. ESLint och Prettier (med Tailwind-plugin). Vitest för ren logik.
- Ett enda repo: sajten i `src/app/(site)`, Studion i `src/app/admin/[[...tool]]`, Sanity-kod i `src/sanity/` och engångsskript i `scripts/`.
- Kodkommentarer på engelska. All text på sajten på svenska.

## Arbetssätt

- Publikt repo [Burra17/efs-njutanger](https://github.com/Burra17/efs-njutanger) och [projektboard](https://github.com/users/Burra17/projects/9) med milstolpen MVP.
- `main` skyddas av ett ruleset utan undantag. PR och grön CI (`ci`) krävs, och bara squash merge är tillåtet. Ingen review krävs (soloprojekt). Force push och radering av `main` är blockerade.
- Brancher raderas automatiskt efter merge. Vercel gör en preview-deploy per PR.
- En issue blir en branch och en PR. Commits följer Conventional Commits på engelska. PR-titeln blir committens titel på `main` och skrivs därför också som en Conventional Commit på engelska. PR-beskrivningen skrivs på svenska.
- Sajten kör på Vercels domän, [efs-njutanger.vercel.app](https://efs-njutanger.vercel.app), tills en egen domän är köpt.

## Öppna frågor

- Ska Swish eller gåvor finnas med? Redaktören bestämmer.
- Telefonnummer och riktiga bilder. De läggs in i Studion utan kodändring.
