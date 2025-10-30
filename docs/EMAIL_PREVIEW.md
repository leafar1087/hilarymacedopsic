## Previsualización del Email de Contacto (Branding)

Este documento muestra cómo luce el correo que se envía vía Resend con el branding (terracota, header con nombre del sitio y logo opcional).

### Vista general
- Header con fondo terracota (#B65C45), nombre del sitio y logo (si `CONTACT_EMAIL_LOGO_URL` está configurado).
- Tabla de detalles (nombre, email, teléfono, servicio) con acentos suaves.
- Bloque del mensaje con saltos de línea preservados.
- Pie con enlace al sitio (`NEXT_PUBLIC_SITE_URL`).
- Versión de texto plano incluida: encabezado, campos clave y enlace de respuesta.

### Cómo previsualizar localmente
1) Configura variables en `.env.local` (ejemplo):
```
EMAIL_PROVIDER=resend
RESEND_API_KEY=re_xxxxxxxxxxxxxxxxxxxxxx
CONTACT_EMAIL_TO=destino@example.com
CONTACT_EMAIL_FROM=no-reply@tusitio.com
NEXT_PUBLIC_SITE_URL=https://hilarymacedo.com
# opcional
CONTACT_EMAIL_LOGO_URL=https://tusitio.com/logo.png
```
2) Arranca la app y envía el formulario en `/contacto`.
3) Revisa tu bandeja de entrada (`CONTACT_EMAIL_TO`) y visualiza el email.

### Extracto de la plantilla HTML
Nota: este es un extracto simplificado del header del email.

```html
<div style="background:#B65C45;color:#fff;padding:18px 24px;display:flex;align-items:center;gap:12px;">
  <!-- Logo opcional -->
  <img src="https://tusitio.com/logo.png" alt="Hilary Macedo - Psicóloga" width="28" height="28" style="display:block;border-radius:6px;background:#fff;object-fit:contain;" />
  <div>
    <div style="font-size:18px;font-weight:700;">Hilary Macedo - Psicóloga</div>
    <div style="opacity:.9;font-size:13px;">Nuevo mensaje de contacto</div>
  </div>
  
</div>
```

Para ver el HTML completo, consulta `lib/email.ts` (función `buildEmailHtml`).


