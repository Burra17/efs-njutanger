# EFS Njutånger

Hemsida för EFS Njutånger. Byggd med Next.js (App Router), TypeScript, Tailwind CSS v4 och Sanity, och hostas på Vercel.

Specifikationen finns i [docs/SPEC.md](docs/SPEC.md) och arbetet planeras på [projektboardet](https://github.com/users/Burra17/projects/9).

## Kom igång

Krav: Node 24 (se `.nvmrc`) och pnpm. Rätt pnpm-version (från `packageManager` i `package.json`) aktiveras med Corepack.

```bash
corepack enable
pnpm install
pnpm dev
```

Öppna sedan [http://localhost:3000](http://localhost:3000).

## Scripts

| Kommando            | Beskrivning                               |
| ------------------- | ----------------------------------------- |
| `pnpm dev`          | Startar utvecklingsservern                |
| `pnpm build`        | Bygger för produktion                     |
| `pnpm start`        | Kör det byggda projektet lokalt           |
| `pnpm lint`         | Kör ESLint                                |
| `pnpm typecheck`    | Typkontroll med TypeScript                |
| `pnpm test`         | Kör testerna med Vitest                   |
| `pnpm format`       | Formaterar koden med Prettier             |
| `pnpm format:check` | Kontrollerar formateringen utan att ändra |

## CI

GitHub Actions kör kontrollerna i tabellen ovan (utom `dev`, `start` och `format`) på varje PR och vid push till `main` ([.github/workflows/ci.yml](.github/workflows/ci.yml)).

## Deploy

Vercel är kopplat till repot. Varje push till `main` deployas till produktion på [efs-njutanger.vercel.app](https://efs-njutanger.vercel.app), och varje PR får en egen preview-deploy med en länk i PR:en. Det finns ingen Vercel-konfiguration i repot, eftersom projektet använder Vercels standardinställningar för Next.js.
