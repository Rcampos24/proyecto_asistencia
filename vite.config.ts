import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import basicSsl from '@vitejs/plugin-basic-ssl';
import { fileURLToPath, URL } from 'node:url';

// Política de seguridad de contenido. Solo se inyecta en el build (en dev Vite necesita scripts inline).
// Mantener sincronizada con deploy/nginx.conf, public/_headers y vercel.json.
const CSP = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com",
  "img-src 'self' data: blob:",
  "connect-src 'self' https://script.google.com https://script.googleusercontent.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  'upgrade-insecure-requests',
].join('; ');

const injectCsp = (): Plugin => ({
  name: 'inject-csp',
  apply: 'build',
  transformIndexHtml: () => [
    { tag: 'meta', attrs: { 'http-equiv': 'Content-Security-Policy', content: CSP }, injectTo: 'head-prepend' },
  ],
});

const securityHeaders = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'no-referrer',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=()',
};

// https://vitejs.dev/config/
export default defineConfig({
  // Rutas relativas: funciona en https://usuario.github.io/repositorio/ y en cualquier hosting
  base: './',
  // basicSsl: certificado autofirmado solo para desarrollo local (GitHub Pages ya trae HTTPS)
  plugins: [react(), { ...basicSsl(), apply: 'serve' }, injectCsp()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
  server: { headers: securityHeaders },
  preview: { headers: { ...securityHeaders, 'Content-Security-Policy': CSP + "; frame-ancestors 'none'" } },
  build: { sourcemap: false },
});
