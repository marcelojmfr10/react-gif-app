# AGENTS.md — 04-gif-expert-app

Buscador de GIFs por categorías (Giphy).

## Stack

- React 19.3.1
- TypeScript 6.0.3
- Vite 6.2.0
- Jest 29.7.0

## Comandos

Gestor de paquetes: `yarn`.

| Comando | Ejecuta |
|---|---|
| `yarn dev` | `vite` |
| `yarn build` | `tsc --noEmit && vite build` |
| `yarn typecheck` | `tsc --noEmit` |
| `yarn lint` | `eslint .` |
| `yarn preview` | `vite preview` |
| `yarn test` | `jest --watchAll` |

## Estructura

| Ruta | Contenido |
|---|---|
| `src/components/` | AddCategory, GifGrid, GifItem |
| `src/hooks/` | useFetchGifs |
| `src/helpers/` | getGifs |
| `src/types/` | Gif, GiphySearchResponse |

## Arquitectura

- `GifExpertApp` guarda categorías; cada `GifGrid` usa `useFetchGifs` → `getGifs`.

## Convenciones

- TypeScript estricto (`.ts`/`.tsx`); props tipadas con interfaces o tipos, sin `prop-types`.
- Componentes funcionales con named exports.
- Tests con Jest + Testing Library en `tests/` replicando `src/`.

Más detalle en [README.md](./README.md).
