# Hilary Macedo - Psicóloga Online

Sitio web profesional para Hilary Macedo, psicóloga especializada en dependencia emocional, rupturas, autoestima y ansiedad. Diseñado para España y Latinoamérica.

## 🚀 Características

- **Diseño responsive** optimizado para móviles y desktop
- **SEO optimizado** con Schema.org y metadatos completos
- **Accesibilidad WCAG 2.1 AA** para inclusión digital
- **Performance optimizada** con Core Web Vitals
- **Multi-idioma** (Español/Inglés)
- **Integración de pagos** con Stripe y PayPal
- **Sistema de reservas** con calendario integrado
- **Cumplimiento legal** GDPR y normativas LATAM

## 🛠️ Tecnologías

- **Next.js 14** - Framework React con App Router
- **TypeScript** - Tipado estático
- **Tailwind CSS** - Estilos utilitarios
- **Framer Motion** - Animaciones
- **React Hook Form** - Manejo de formularios
- **Next SEO** - Optimización SEO

## 📁 Estructura del Proyecto

```
hilary-macedo-psicologa/
├── app/                    # App Router de Next.js
│   ├── globals.css        # Estilos globales
│   ├── layout.tsx         # Layout principal
│   ├── page.tsx          # Página de inicio
│   ├── api/
│   │   └── contacto/route.ts  # Endpoint POST /api/contacto
│   ├── sobre-mi/        # Página sobre mí
│   ├── servicios/        # Página de servicios
│   ├── agenda/           # Sistema de reservas
│   ├── privacidad/       # Política de privacidad
│   ├── aviso-legal/      # Aviso legal
│   └── cookies/          # Política de cookies
├── components/           # Componentes reutilizables
│   ├── Header.tsx       # Navegación principal
│   ├── Footer.tsx       # Pie de página
│   ├── Hero.tsx         # Sección hero
│   ├── Services.tsx     # Tarjetas de servicios
│   ├── Calendar.tsx     # Calendario de reservas
│   ├── PaymentInfo.tsx  # Información de pagos
│   ├── StructuredData.tsx # Schema.org
│   ├── Analytics.tsx    # Google Analytics
│   └── CookieConsent.tsx # Consentimiento cookies
├── hooks/                # Hooks reutilizables
│   ├── useContactForm.ts
│   └── useSectionObserver.ts
├── lib/                  # Utilidades y configuración
│   ├── api.ts            # Cliente fetch para APIs internas
│   ├── constants.ts      # Constantes de branding/SEO
│   ├── email.ts          # Envío de correo (Resend)
│   ├── env.ts            # Variables de entorno tipadas
│   ├── seo.ts            # Metadatos comunes
│   └── webhook.ts        # Formateadores (generic/slack/discord)
├── public/              # Archivos estáticos
│   └── images/         # Imágenes optimizadas
└── docs/               # Documentación
    ARQUITECTURA.md
    EMAIL_PREVIEW.md
```

## 🎨 Paleta de Colores

- **Terracota**: #B65C45 (Color principal)
- **Warm**: #F5A623 (Acentos cálidos)
- **Beige**: #78716C (Neutros)
- **Grises**: Escala completa para textos y fondos

## 📱 Páginas Principales

### 🏠 Inicio
- Hero section con propuesta de valor
- Problema → Promesa
- Servicios destacados
- Sobre Hilary (preview)
- Testimonios
- Recursos recientes
- CTA final

### 👩‍⚕️ Sobre Mí
- Historia personal y profesional
- Formación y especialización
- Metodología de trabajo
- Valores y compromiso
- Credenciales

### 🛠️ Servicios
- Consulta Individual Online (80€)
- Acompañamiento en Rupturas (450€)
- Talleres y Microprogramas (120€)
- FAQ específicas
- Proceso de reserva

### 📅 Agenda
- Selección de servicios
- Calendario interactivo
- Información de pago
- Indicadores de confianza
- FAQ sobre reservas

## 🔧 Configuración

### Variables de Entorno

```env
# Analytics
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
NEXT_PUBLIC_GTM_ID=GTM-XXXXXXX
NEXT_PUBLIC_FB_PIXEL_ID=XXXXXXXXXX
NEXT_PUBLIC_HOTJAR_ID=XXXXXXX

# Pagos
STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
PAYPAL_CLIENT_ID=...

# URL pública (SEO)
NEXT_PUBLIC_SITE_URL=https://hilarymacedo.com

# Webhook de contacto (opcional)
CONTACT_WEBHOOK_URL=
# Formato: generic | slack | discord
CONTACT_WEBHOOK_FORMAT=generic

# Email (opcional, Resend)
EMAIL_PROVIDER=resend
RESEND_API_KEY=re_...
CONTACT_EMAIL_TO=
CONTACT_EMAIL_FROM=no-reply@hilarymacedo.com
# Logo opcional en emails
CONTACT_EMAIL_LOGO_URL=
```

### Instalación

```bash
# Instalar dependencias
npm install

# Desarrollo
npm run dev

# Producción
npm run build
npm start
```

## 📊 SEO y Performance

### Metadatos
- Títulos optimizados (≤60 caracteres)
- Descripciones (≤155 caracteres)
- Open Graph y Twitter Cards
- Schema.org estructurado

### Schema.org
- Person (Hilary Macedo)
- MedicalBusiness
- Service
- FAQPage
- Article
- BreadcrumbList

### Core Web Vitals
- LCP < 2.5s
- FID < 100ms
- CLS < 0.1
- Optimización de imágenes (WebP/AVIF)
- Lazy loading
- Code splitting
- Carga dinámica del calendario con `next/dynamic` en `app/agenda/page.tsx`
 - Emails con versión HTML (branding) y texto plano para mejor entregabilidad

## 🌍 Internacionalización

### Mercados Objetivo
- **España** (Principal)
- **Perú** (LATAM)
- **México** (LATAM)
- **Colombia** (LATAM)
- **Chile** (LATAM)

### Adaptaciones LATAM
- Precios en USD + moneda local
- Horarios optimizados por zona
- Métodos de pago locales
- WhatsApp con prefijos locales
- Normativas específicas por país

## 💳 Integraciones de Pago

### Métodos Soportados
- **Stripe** (Internacional)
- **PayPal** (Internacional)
- **Mercado Pago** (LATAM)
- **PayU** (LATAM)
- **Wompi** (Colombia)
- **Culqi** (Perú)
- **Conekta** (México)

### Monedas
- EUR (España)
- USD (Internacional)
- PEN (Perú)
- MXN (México)
- COP (Colombia)
- CLP (Chile)

## 🔒 Cumplimiento Legal

### GDPR (Europa)
- Consentimiento explícito
- Derechos ARCO/ARSP
- Política de privacidad
- Cookies granulares
- DPO si aplica

### LATAM
- **Perú**: Ley 29733 (Habeas Data)
- **México**: LFPDPPP
- **Colombia**: Ley 1581 (Habeas Data)
- **Chile**: Ley 19.628

## 📈 Analytics y Tracking

### Eventos Personalizados
- `reserva_iniciada`
- `pago_completado`
- `formulario_enviado`
- `descarga_guia`
- `click_whatsapp`

### KPIs Principales
- CTR en botones de reserva
- Tasa de conversión
- Tiempo en página
- Tasa de rebote
- CAC orgánico

## 🚀 Plan de Lanzamiento

### Pre-lanzamiento
- [ ] Configurar dominio y SSL
- [ ] Configurar analytics
- [ ] Optimizar imágenes
- [ ] Test de accesibilidad
- [ ] Test de performance
- [ ] Verificar SEO técnico

### Lanzamiento
- [ ] Deploy en producción
- [ ] Configurar Google Search Console
- [ ] Verificar sitemap.xml
- [ ] Test de formularios
- [ ] Test de pagos
- [ ] Backup inicial

### Post-lanzamiento
- [ ] Monitoreo de errores
- [ ] Análisis de tráfico
- [ ] Optimización continua
- [ ] Actualización de contenidos
- [ ] Mantenimiento regular

## 📝 Plan de Contenidos

### Blog (12 artículos)
1. "Cómo identificar la dependencia emocional: 5 señales clave"
2. "Guía práctica para poner límites saludables"
3. "Sanar después de una ruptura: el proceso completo"
4. "Autoestima: 7 estrategias para fortalecerla"
5. "Ansiedad en las relaciones: cómo manejarla"
6. "Patrones familiares tóxicos: cómo romperlos"
7. "Duelo en las rupturas: las 5 fases"
8. "Comunicación asertiva: técnicas prácticas"
9. "Autocuidado emocional: más allá del spa"
10. "Relaciones saludables: qué buscar"
11. "Trabajo en la autoestima: ejercicios diarios"
12. "Cierre de ciclos: rituales para sanar"

### Lead Magnets (3 recursos)
1. **"Guía de Dependencia Emocional"** (PDF, 15 páginas)
2. **"Manual de Límites Saludables"** (PDF, 12 páginas)
3. **"Kit de Supervivencia Post-Ruptura"** (PDF + audios, 20 páginas)

## 🎯 Objetivos del Sitio

### Primarios
- Captar consultas online
- Vender servicios terapéuticos
- Construir autoridad profesional
- Generar leads cualificados

### Secundarios
- Educar sobre salud mental
- Crear comunidad
- Generar ingresos pasivos
- Expandir a nuevos mercados

## 📞 Contacto y Soporte

- **Email**: hola@hilarymacedo.com
- **Teléfono**: +34 612 345 678
- **WhatsApp**: +34 612 345 678
- **Ubicación**: Madrid, España

## 📄 Licencia

Este proyecto es propiedad de Hilary Macedo. Todos los derechos reservados.

---

**Desarrollado con ❤️ para el bienestar mental**
