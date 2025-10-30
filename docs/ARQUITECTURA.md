## Arquitectura y funcionamiento del proyecto

Este proyecto es un sitio en Next.js 14 (App Router) con TypeScript, Tailwind CSS y componentes React. A continuación se describe su estructura, rutas, dependencias clave y flujo de ejecución para facilitar su mantenimiento y evolución.

### Tecnologías principales
- **Next.js 14 (App Router)**: en `app/` se definen las rutas y el layout. Scripts en `package.json` (`dev`, `build`, `start`).
- **React 18**: componentes funcionales y hooks.
- **TypeScript**: tipado estático.
- **Tailwind CSS**: utilidades de estilo, plugins `@tailwindcss/forms` y `@tailwindcss/typography`.
- **Utilidades**: `date-fns` para fechas, `framer-motion` para animaciones, `react-hook-form` para formularios, `react-intersection-observer` para lazy/interacciones.

### Estructura de carpetas relevante
- `app/`: Rutas y páginas del App Router.
  - `layout.tsx`: layout raíz (metadatos globales, tipografías, estilos globales, cabecera y pie si se incluyen aquí).
  - `page.tsx`: página de inicio (`/`).
  - `agenda/page.tsx`: ruta `/agenda`.
  - `aviso-legal/page.tsx`: ruta `/aviso-legal`.
  - `contacto/page.tsx`: ruta `/contacto`.
  - `cookies/page.tsx`: ruta `/cookies`.
  - `privacidad/page.tsx`: ruta `/privacidad`.
  - `servicios/page.tsx`: ruta `/servicios`.
  - `sobre-mi/page.tsx`: ruta `/sobre-mi`.
- `components/`: Componentes reutilizables de UI (cabeceras, héroes, CTA, calendarios, testimonios, etc.).
- `styles`/`app/globals.css`: estilos globales (Tailwind importado aquí). En este repo está en `app/globals.css`.
- `docs/`: documentación del proyecto.

### Rutas y navegación
El App Router mapea la estructura de carpetas de `app/` a rutas públicas:
- `/` → `app/page.tsx`.
- `/agenda` → `app/agenda/page.tsx`.
- `/aviso-legal` → `app/aviso-legal/page.tsx`.
- `/contacto` → `app/contacto/page.tsx`.
- `/cookies` → `app/cookies/page.tsx`.
- `/privacidad` → `app/privacidad/page.tsx`.
- `/servicios` → `app/servicios/page.tsx`.
- `/sobre-mi` → `app/sobre-mi/page.tsx`.

Si se requieren subrutas o rutas dinámicas, se crean carpetas con nombre de segmento (p. ej. `[slug]/page.tsx`). Para API Routes con App Router, se usaría `app/api/<endpoint>/route.ts` exportando `GET`, `POST`, etc. Actualmente, el proyecto no incluye endpoints API locales.

### Datos y estado
- El contenido es principalmente estático o renderizado en el servidor (SSR/SSG) según definas `generateMetadata` o `export const metadata` en cada página.
- Formularios (p. ej. en `contacto`) usan `react-hook-form`. La validación adicional puede integrarse con Zod/Yup si se desea.
- `Calendar.tsx` y `react-calendar` soportan selección de fechas para la agenda (no hay backend en este repo; la integración sería vía API externa o endpoint en `app/api/`).

### SEO y analítica
- `next-seo` y el componente `StructuredData.tsx` para JSON-LD.
- `Analytics.tsx` puede incluir scripts de analítica (p. ej. GA/umami). Requiere claves vía variables de entorno si se configura.

### Estilos
- Tailwind configurado en `tailwind.config.js`, `postcss.config.js` y `app/globals.css`.
- Plugins: `@tailwindcss/forms`, `@tailwindcss/typography`.

### Configuración de build/ejecución
- Desarrollo: `npm run dev` → `http://localhost:3000`.
- Producción: `npm run build` y `npm run start`.
- Export estático opcional: `npm run export` genera `out/` (si todo es estático).

### Variables de entorno
Usar `.env` y `.env.local` para claves/URLs. No versionar `.env*` (ver `.gitignore`). Proveer `/.env.example` con claves ficticias para desarrolladores.

### Flujo típico de desarrollo
1. Crear/editar componentes en `components/`.
2. Componer páginas en `app/<ruta>/page.tsx`.
3. Ajustar metadatos en cada página o en `app/layout.tsx`.
4. Estilar con Tailwind.
5. Añadir validación o efectos según necesidad.

### Cómo añadir una API interna (si se necesita)
1. Crear carpeta `app/api/<nombre>/route.ts`.
2. Exportar handlers:
   ```ts
   export async function POST(req: Request) {
     const data = await req.json();
     return Response.json({ ok: true });
   }
   ```
3. Consumir desde el cliente con `fetch('/api/<nombre>', { method: 'POST' })` o desde componentes Server.

### Webhooks de contacto (Slack u otros)
- Endpoint ya creado: `POST /api/contacto`.
- Variables de entorno:
  - `CONTACT_WEBHOOK_URL`: URL del webhook (opcional). Si no se define, el endpoint responde OK sin notificar a terceros.
  - `CONTACT_WEBHOOK_FORMAT`: `slack`, `discord` o `generic` (por defecto `generic`).
- Formatos soportados:
  - `generic`: `{ type: 'contact_form', ts, data: { name, email, phone, service, message } }`.
  - `slack`: payload con `text` y `blocks` compatible con Slack Incoming Webhooks.
  - `discord`: payload con `content` y `embeds` compatible con Discord Webhooks.
- Archivos relevantes:
  - `app/api/contacto/route.ts`: validación, envío opcional a webhook y respuesta `{ ok, delivered }`.
  - `lib/env.ts`: lectura de variables (`CONTACT_WEBHOOK_URL`, `CONTACT_WEBHOOK_FORMAT`).
  - `lib/webhook.ts`: construcción del payload `generic`, `slack` o `discord`.

Ejemplo de configuración (zsh):
```
export CONTACT_WEBHOOK_URL='https://hooks.slack.com/services/XXX/YYY/ZZZ'
export CONTACT_WEBHOOK_FORMAT='slack'
```

### Envío de correo (Resend)
- Opcionalmente, el endpoint también puede enviar un email usando Resend.
- Variables de entorno necesarias:
  - `EMAIL_PROVIDER=resend`
  - `RESEND_API_KEY=xxxxxxxxxxxxxxxxxxxxxxxx`
  - `CONTACT_EMAIL_TO=destino@example.com`
  - `CONTACT_EMAIL_FROM=no-reply@hilarymacedo.com`
- Archivos relevantes:
  - `lib/env.ts`: lectura de credenciales y banderas.
  - `lib/email.ts`: integración HTTP con Resend. Plantilla HTML con branding (terracota) y soporte de logo.
  - `app/api/contacto/route.ts`: envía a webhook y/o email; responde `{ ok, delivered, emailed }`.

Ejemplo (zsh):
```
export EMAIL_PROVIDER='resend'
export RESEND_API_KEY='re_xxxxxxxxxxxxxxxxxxxxxx'
export CONTACT_EMAIL_TO='contacto@tusitio.com'
export CONTACT_EMAIL_FROM='no-reply@tusitio.com'
export CONTACT_EMAIL_LOGO_URL='https://tusitio.com/logo.png'
```

### Dependencias destacadas y uso
- `react-hook-form`: manejo de formularios y validación básica.
- `date-fns`: formateo y utilidades de fecha.
- `framer-motion`: animaciones de entrada/interacción.
- `react-intersection-observer`: disparar efectos al entrar en viewport.
- `react-calendar`: UI de calendario (accesible vía `components/Calendar.tsx`).

### Despliegue
- Puede desplegarse en Vercel (config por defecto de Next.js). Añadir variables de entorno en el panel.
- Alternativas: Docker/Node server con `next start` detrás de un reverse proxy.

### Puntos a cuidar para mantenimiento
- Tipar props de componentes y evitar `any`.
- Centralizar metadatos (SEO) y constantes compartidas.
- Evitar duplicación de textos (extraer a módulos o CMS si crece).
- Mantener componentes puros/presentacionales separados de lógica (containers/hooks si se complejiza).

### Árbol resumido (parcial)
```
app/
  layout.tsx
  page.tsx
  agenda/page.tsx
  aviso-legal/page.tsx
  contacto/page.tsx
  cookies/page.tsx
  privacidad/page.tsx
  servicios/page.tsx
  sobre-mi/page.tsx
components/
  ...
docs/
  ARQUITECTURA.md
```


