# Prototipo Next.js — Flux (store + vista)

Aplicación mínima con **Next.js 14** y **TypeScript** que ilustra un flujo tipo **Flux**:

- `src/lib/store.ts`: estado central, `dispatch` y `subscribe`.
- `src/components/FluxView.tsx`: componente cliente que lee el store y despacha acciones.

## Requisitos

- Node.js 18 o superior  
- npm (incluido con Node)

## Instalación y ejecución

```bash
cd prototipo
npm install
npm run dev
```

Abrir en el navegador: [http://localhost:3000](http://localhost:3000)

## Build de producción

```bash
npm run build
npm start
```

## Estructura

```
prototipo/
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── globals.css
│   ├── components/
│   │   └── FluxView.tsx
│   └── lib/
│       └── store.ts
├── package.json
├── tsconfig.json
└── next.config.mjs
```

Este código es el que debe enlazarse en el documento Word como **repositorio de código fuente** y demostrarse en el **video** de la entrega.
