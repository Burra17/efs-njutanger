# EFS Njutånger

Hemsida för EFS Njutånger. Byggd med Next.js (App Router), TypeScript, Tailwind CSS v4 och Sanity, och hostas på Vercel.

Specifikationen finns i [docs/SPEC.md](docs/SPEC.md) och arbetet planeras på [projektboardet](https://github.com/users/Burra17/projects/9).

## Kom igång

Krav: Node 24 (se `.nvmrc`) och pnpm. Rätt pnpm-version (från `packageManager` i `package.json`) aktiveras med Corepack.

```bash
corepack enable
pnpm install
cp .env.example .env.local   # fyll i Sanity-projektets ID
pnpm dev
```

Öppna sedan [http://localhost:3000](http://localhost:3000). Sanity Studio finns på [/admin](http://localhost:3000/admin).

## Sanity

Projekt-ID `v4nfo4fl`, dataset `production` (publikt läsbart). Miljövariablerna står i [.env.example](.env.example) och är satta i Vercel för Production och Preview. CI har samma publika värden i workflowet.

Data hämtas med `sanityFetch` i `src/sanity/fetch.ts`, som cachar med `"use cache"` och taggar per dokumenttyp. Frågorna skrivs med `defineQuery` i `src/sanity/queries.ts`. Kör `pnpm typegen` efter ändringar i scheman eller frågor och committa `src/sanity/types.ts`. CI kontrollerar att filen är aktuell.

### Publicering och revalidering

Datan cachas med `cacheLife("hours")`, så att första besöket efter en timme hämtar ny data även utan publicering. Det gör att passerade händelser försvinner. Vid publicering anropar en webhook i Sanity `POST /api/revalidate`, som verifierar signaturen och revaliderar taggen för den ändrade dokumenttypen direkt.

Webhooken skapas i [sanity.io/manage](https://www.sanity.io/manage) under API → Webhooks:

| Inställning | Värde                                                            |
| ----------- | ---------------------------------------------------------------- |
| URL         | `https://efs-njutanger.vercel.app/api/revalidate`                |
| Dataset     | `production`                                                     |
| Trigger on  | Create, Update, Delete                                           |
| Filter      | `_type in ["homePage", "siteSettings", "activity"]`              |
| Projection  | `{_type}`                                                        |
| HTTP method | POST                                                             |
| Secret      | samma värde som `SANITY_REVALIDATE_SECRET` i Vercel (Production) |
| Drafts      | av                                                               |

Nya dokumenttyper som sajten läser läggs till både i `src/lib/cache-tags.ts` och i webhookens filter.

CORS tillåter `http://localhost:3000`, `https://efs-njutanger.vercel.app` och `https://efs-njutanger-*-andre-petterssons-projects.vercel.app` (bara det egna Vercel-teamets previews), alla med credentials. Ändra med `pnpm exec sanity cors` efter `pnpm exec sanity login`.

## Scripts

| Kommando            | Beskrivning                                    |
| ------------------- | ---------------------------------------------- |
| `pnpm dev`          | Startar utvecklingsservern                     |
| `pnpm build`        | Bygger för produktion                          |
| `pnpm start`        | Kör det byggda projektet lokalt                |
| `pnpm lint`         | Kör ESLint                                     |
| `pnpm typecheck`    | Typkontroll med TypeScript                     |
| `pnpm typegen`      | Genererar Sanity-typer från schema och queries |
| `pnpm test`         | Kör testerna med Vitest                        |
| `pnpm format`       | Formaterar koden med Prettier                  |
| `pnpm format:check` | Kontrollerar formateringen utan att ändra      |

## CI

GitHub Actions kör kontrollerna i tabellen ovan (utom `dev`, `start` och `format`) på varje PR och vid push till `main` ([.github/workflows/ci.yml](.github/workflows/ci.yml)). `typegen` körs där bara för att kontrollera att de genererade typerna är aktuella.

## Deploy

Vercel är kopplat till repot. Varje push till `main` deployas till produktion på [efs-njutanger.vercel.app](https://efs-njutanger.vercel.app), och varje PR får en egen preview-deploy med en länk i PR:en. Det finns ingen Vercel-konfiguration i repot, eftersom projektet använder Vercels standardinställningar för Next.js.
