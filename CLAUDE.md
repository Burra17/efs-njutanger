@AGENTS.md

# EFS Njutånger

Hemsida för EFS Njutånger med Next.js (App Router), TypeScript, Tailwind CSS v4 och Sanity, hostad på Vercel. Vad som ska byggas och alla beslut om omfattning, design och innehåll står i [docs/SPEC.md](docs/SPEC.md). Läs den i stället för att gissa. Den här filen beskriver bara hur vi jobbar.

## Kommandon

| Kommando            | Vad det gör                                       |
| ------------------- | ------------------------------------------------- |
| `pnpm dev`          | Utvecklingsserver på port 3000                    |
| `pnpm build`        | Produktionsbygge                                  |
| `pnpm start`        | Kör det byggda projektet lokalt                   |
| `pnpm lint`         | ESLint                                            |
| `pnpm typecheck`    | Genererar Next-typer och kör `tsc --noEmit`       |
| `pnpm typegen`      | Genererar Sanity-typer till `src/sanity/types.ts` |
| `pnpm test`         | Vitest, en körning                                |
| `pnpm format`       | Formaterar allt med Prettier                      |
| `pnpm format:check` | Kontrollerar formatering utan att ändra           |

Kör alltid pnpm, aldrig npm eller yarn. Tester ligger bredvid koden som `*.test.ts`.

## Mappstruktur

```text
docs/SPEC.md                 # specifikationen
docs/design/                 # designreferens (preview.html) och loggans förlaga
.github/workflows/ci.yml     # CI-jobbet ci
sanity.config.ts             # Studions konfiguration (sanity.cli.ts för CLI:t)
src/app/                     # root-layout, globals.css och typsnitt
src/app/(site)/              # sajtens sidor med header och footer
src/app/admin/[[...tool]]/   # Sanity Studio
src/app/api/revalidate/      # webhook från Sanity som revaliderar cachen
src/assets/                  # statiska bilder som importeras, t.ex. kartbilden
src/components/              # delade komponenter, t.ex. Logo
src/lib/                     # ren logik med tester
src/sanity/                  # scheman, klient, GROQ-queries och genererade typer
scripts/                     # engångsskript, t.ex. seed
```

## Kodkonventioner

Grundreglerna för teknik och design står i SPEC under Teknik och Design. Utöver dem gäller följande:

- Kodkommentarer, identifierare och commits skrivs på engelska. All text som syns på sajten och i Studion skrivs på svenska.
- Använd inte `any` eller `@ts-ignore`.
- Komponenter är serverkomponenter som standard. Lägg till `"use client"` bara när komponenten behöver interaktivitet.
- Färger och typsnitt hämtas från tokens i `globals.css`, aldrig som hårdkodade hex-värden i komponenterna.
- Det som SPEC kallar hårdkodat ligger i koden. Allt annat innehåll hämtas från Sanity.

## Fråga först

- **npm-paket:** Fråga innan du lägger till ett paket som inte står i SPEC eller issuen. Föreslå gärna paket.
- **Sanity production:** Skriv aldrig till datasetet `production` utan att fråga. Undantaget är seed-skriptet i #38, som körs en gång.
- **Schemafält:** Säg till innan ett schemafält som har innehåll tas bort eller döps om.

## Arbetsflöde per issue

1. **Grilla först.** Flytta issuen till In Progress på [projektboardet](https://github.com/users/Burra17/projects/9). Läs issuen, SPEC och, för UI, [previewn](docs/design/preview.html). Om något är oklart, saknas eller avviker från SPEC frågar du användaren innan du skriver kod. Är issuen tydlig går du direkt vidare. I #16, #17, #26 och #27 visar du alltid en plan och får den godkänd innan du skriver kod.
2. **Branch.** Skapa en branch från en uppdaterad `main` med namnet `<typ>/<issue>-<kort-slug>`, till exempel `feat/21-hero`.
3. **Implementera** tills issuens "Klart när"-punkter är uppfyllda. Ren logik i `src/lib/` skrivs med TDD: testet först. Det gäller särskilt #27.
4. **Code review.** Granska din egen diff med `/code-review` och åtgärda det som kommer upp.
5. **Användaren testar lokalt.** Stanna här och be användaren testa. Du committar ingenting innan användaren har godkänt.
6. **Commit och PR.** Uppdatera först den dokumentation som påverkas av ändringen: `README.md`, `CLAUDE.md` och `docs/SPEC.md`. Committa sedan enligt Conventional Commits på engelska, pusha och öppna en PR. PR-titeln skrivs på engelska som en Conventional Commit, eftersom den blir committens titel på `main`. PR-beskrivningen skrivs på svenska och innehåller `Closes #<nr>`. Använd `/pr` för PR-texten.
   - Ingen attribution: inga `Co-Authored-By`-rader och ingen rad om "Generated with Claude Code", varken i commits eller i PR:er.
7. **CI och merge.** `main` är skyddad enligt SPEC under Arbetssätt. CI-jobbet `ci` ([.github/workflows/ci.yml](.github/workflows/ci.yml)) måste vara grönt innan merge. Om CI blir röd på PR:en fixar du det. Mergen gör användaren själv, med squash merge. Du mergar aldrig.

## Definition of done

- Alla "Klart när"-punkter i issuen är uppfyllda.
- `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm format:check` och `pnpm build` går igenom. CI är grön på PR:en.
- Ren logik har tester i Vitest.
- UI-ändringar är kontrollerade i webbläsaren på mobil- och desktopbredd utan fel i konsolen och uppfyller WCAG 2.1 AA.
- Code review är gjord och åtgärdad.
- Användaren har testat och godkänt ändringen.
- Dokumentationen (`README.md`, `CLAUDE.md`, `docs/SPEC.md`) stämmer med ändringen innan PR:en skapas. Om till exempel kommandon, mappstruktur eller omfattning har ändrats ska det synas där.
