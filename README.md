# 04-gif-expert-app

Buscador de GIFs por categorías (Giphy).

## Stack

- React 19.3.1
- TypeScript 6.0.3
- Vite 6.2.0
- Jest 29.7.0

## Arquitectura

- `GifExpertApp` guarda categorías; cada `GifGrid` usa `useFetchGifs` → `getGifs`.

### Estructura

| Ruta | Contenido |
|---|---|
| `src/components/` | AddCategory, GifGrid, GifItem |
| `src/hooks/` | useFetchGifs |
| `src/helpers/` | getGifs |
| `src/types/` | Gif, GiphySearchResponse |

## Puesta en marcha

```bash
yarn install
yarn dev
```

## Scripts

| Comando | Ejecuta |
|---|---|
| `yarn dev` | `vite` |
| `yarn build` | `tsc --noEmit && vite build` |
| `yarn typecheck` | `tsc --noEmit` |
| `yarn lint` | `eslint .` |
| `yarn preview` | `vite preview` |
| `yarn test` | `jest --watchAll` |
