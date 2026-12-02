# Café Crème website

A static React and TypeScript landing page built with Vite and Tailwind CSS.

## Local development

Use the Node version supported by the locked Vite version and restore dependencies with npm.

```sh
npm ci
npm run dev
npm run lint
node --import tsx --test src/data/cafeData.test.ts
npm run build
npm run preview
```

The website uses public images, Google Fonts and outbound business links. Local development requires no API credentials.

The audit and implementation records are in [website-audit](website-audit/).
