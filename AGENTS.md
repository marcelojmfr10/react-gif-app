# AGENTS.md — 04-gif-expert-app

Buscador de GIFs por categorías (Giphy).

## Stack

- React 18.2.0
- Vite 6.2.0
- Jest 29.7.0

## Comandos

Gestor de paquetes: `yarn`.

| Comando | Ejecuta |
|---|---|
| `yarn dev` | `vite` |
| `yarn build` | `vite build` |
| `yarn lint` | `eslint .` |
| `yarn preview` | `vite preview` |
| `yarn test` | `jest --watchAll` |

## Estructura

| Ruta | Contenido |
|---|---|
| `src/components/` | AddCategory, GifGrid, GifItem |
| `src/hooks/` | useFetchGifs |
| `src/helpers/` | getGifs |

## Arquitectura

- `GifExpertApp` guarda categorías; cada `GifGrid` usa `useFetchGifs` → `getGifs`.

## Convenciones

- JSX en JavaScript, componentes funcionales con named exports.
- Tests con Jest + Testing Library en `tests/` replicando `src/`.

Más detalle en [README.md](./README.md).
