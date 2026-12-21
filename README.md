# Club Deportivo · Old Green RC

Panel de gestión (asistencia, inscripciones, reportes) con React + Vite + TypeScript + Tailwind, conectado a Google Sheets mediante Google Apps Script.

## Publicar en GitHub Pages (sin instalar Node.js)

1. Sube el repositorio a GitHub (rama `main`).
2. **Settings → Pages → Build and deployment → Source: "GitHub Actions"**.
3. **Settings → Secrets and variables → Actions → pestaña Variables → New repository variable**:
   - `VITE_APPS_SCRIPT_URL` = `https://script.google.com/macros/s/TU_DEPLOYMENT_ID/exec`
   - `VITE_SHEET_ID` = `TU_SHEET_ID`
4. Haz un commit (o ve a **Actions → Desplegar en GitHub Pages → Run workflow**). GitHub compila el proyecto y lo publica en
   `https://TU_USUARIO.github.io/NOMBRE_DEL_REPO/` con **HTTPS incluido**.

El workflow está en `.github/workflows/deploy.yml`. Node.js solo se usa dentro de los servidores de GitHub durante la compilación; el sitio publicado es HTML/JS/CSS estático.

## Desarrollo local (opcional, requiere Node.js)

```bash
cp .env.example .env
npm install
npm run dev     # https://localhost:5173
```

Antes de usar en producción, lee **[SECURITY.md](./SECURITY.md)** (backend `apps-script/Auth.gs`).

## Estructura

- `src/` aplicación · `apps-script/` backend de autenticación · `.github/workflows/` despliegue
- `deploy/`, `public/_headers`, `vercel.json` alternativas de hosting con cabeceras de seguridad
