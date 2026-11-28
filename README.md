# GRUPO SHEBA-CHUQUI SAC — Sitio web corporativo

Next.js (App Router) · React · TypeScript estricto · Tailwind CSS v4 · Lucide · React Hook Form + Zod.

## Instalación y ejecución

```bash
npm install
cp .env.example .env.local   # completar variables
npm run dev                  # http://localhost:3000
npm run typecheck && npm run lint
npm run build && npm start   # producción
```

Requiere Node 20.9+ (probado en Node 22).

## Variables de entorno

| Variable | Uso |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | URL pública (canonical, sitemap, Open Graph, JSON-LD) |
| `RESEND_API_KEY` | API key de Resend para enviar las cotizaciones |
| `CONTACT_FROM_EMAIL` | Remitente verificado en Resend |
| `CONTACT_TO_EMAIL` | Destinatario(s), separados por coma |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` / `TURNSTILE_SECRET_KEY` | Opcional: Cloudflare Turnstile |
| `NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL` | Opcional: iframe de Google Maps con la ubicación exacta |

Sin `RESEND_API_KEY` el formulario NO simula envíos: el API responde 503 y la web muestra un mensaje con enlace a WhatsApp.

## Estructura

```
src/app            layout, page, api/contact, sitemap, robots, opengraph, privacidad, 404
src/components     layout/ sections/ ui/ forms/
src/data           site.ts (contacto), services.ts, content.ts (nosotros, proyectos, marcas)
src/lib            validation (Zod compartido), mailer, rate-limit, seo
public/logos       logo-color.png, logo-light.png
```

Todo el contenido editable está en `src/data`.

## Despliegue

Vercel (recomendado) o VPS con `npm run build && npm start` detrás de Nginx con HTTPS. Configurar las variables de entorno en el panel. El rate limit es en memoria (válido en una sola instancia); en serverless multi-instancia usar Upstash/Redis.

## Seguridad implementada

Validación Zod en cliente y servidor, sanitización, honeypot, tiempo mínimo de llenado, rate limit por IP, verificación de Origin, Turnstile opcional, escape HTML en el correo, cabeceras (CSP, HSTS, X-Frame-Options, etc.), sin claves en el cliente.

## Pendiente de la empresa (reemplazar antes de publicar)

1. **Fotografías reales** de obras (hero, servicios, proyectos). Hoy se usan ilustraciones técnicas SVG; los proyectos están marcados "Demostrativo" (`isDemo` en `src/data/content.ts`). Con fotos: rellenar `images` y poner `isDemo: false`.
2. **Logos oficiales de las 13 marcas** en `public/logos/brands/` y completar `logo` en `src/data/content.ts`. Hoy solo se muestra el nombre.
3. **Misión, visión y valores**: textos propuestos, validar con gerencia.
4. **Teléfono `952 555 2598`**: tiene 10 dígitos; confirmar. No se publica (`verified: false`).
5. **Correo `cj...@gmail.com`**: truncado en el brochure; completar en `src/data/site.ts`. No se publica.
6. **Número de WhatsApp**: se usa 950 464 960; confirmar (`WHATSAPP_NUMBER`).
7. **Ubicación exacta** para Google Maps (`NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL`) y **redes sociales** (`socialLinks`).
8. **Política de privacidad**: borrador genérico; revisar con asesor legal (Ley 29733).
9. Cuenta de Resend + dominio verificado; dominio definitivo en `NEXT_PUBLIC_SITE_URL`.
10. Ejecutar Lighthouse en el despliegue final (no se pudo ejecutar durante el desarrollo).
