# Prototipo Next.js — Flux y capas (Vista, Orquestación, Store, API)

Aplicación con **Next.js 14** y **TypeScript** alineada al diagrama de **cuatro capas**:

| Capa | Carpeta / archivo |
|------|-------------------|
| Presentación (Vista) | `src/components/FluxView.tsx` |
| Orquestación — acciones / casos de uso | `src/orchestration/counterOrchestration.ts` |
| Estado central (Store) | `src/lib/store.ts` |
| Servicios / API | `src/services/counterApi.ts` |

La vista **no** llama a HTTP: invoca funciones de orquestación. La orquestación llama al servicio (simulado con latencia), mapea el DTO y despacha acciones tipadas al store.

## Requisitos

- Node.js 18+
- npm

## Instalación y ejecución

Desde esta carpeta (`arquitectura_frontend_unidad_3`):

```bash
npm install
npm run dev
```

Abrir [http://localhost:3000](http://localhost:3000).

- **Incrementar (local):** orquestación → `store.dispatch({ type: 'INCREMENT' })`.
- **Incrementar vía API (simulada):** orquestación → `fetchServerIncrement` → mapeo DTO → `store.dispatch({ type: 'SET_COUNT', payload })`.

## Build

```bash
npm run build
npm start
```

## Estructura

```
src/
├── app/
├── components/
│   └── FluxView.tsx
├── lib/
│   └── store.ts
├── orchestration/
│   └── counterOrchestration.ts
└── services/
    └── counterApi.ts
```
