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
