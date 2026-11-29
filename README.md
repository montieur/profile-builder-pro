# Portfólio — Jordy Monteiro

Site estático de portfólio profissional (Geoprocessamento, Drones e SIG).
Publicado em https://jordymonteiro.tec.br

## Stack

Vite · React 18 · TypeScript · Tailwind CSS · shadcn/ui · Framer Motion · Vitest

## Desenvolvimento

```bash
npm ci
npm run dev      # http://localhost:8080
npm run build    # gera ./dist
npm run lint
npm test
```

## Deploy

Push na `main` dispara `.github/workflows/deploy.yml` (`npm ci` + `npm run build`) e publica `./dist` no GitHub Pages em ~2–3 min.

- Domínio: `CNAME` → `jordymonteiro.tec.br` (DNS no Registro.br: 4 registros A do GitHub Pages + CNAME `www` → `montieur.github.io`)
- Analytics: Google Analytics 4 (`index.html`) com banner de consentimento LGPD (`CookieConsent`)
- Mantenha `package-lock.json` sincronizado (`npm install` após alterar dependências), pois o CI usa `npm ci`.
