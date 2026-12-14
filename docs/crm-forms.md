# Inventario CRM — Aamsa
**Kit:** cs-crm-kit v1.1 · **Proyecto Constructor:** 2ddc5ac3-9998-4d16-bf69-288782aaa0de · **Fecha:** 2026-12-14

Los archivos del kit se copiaron tal cual. `lib/cs/attribution.ts`, `lib/cs/lead.ts`, `app/api/lead/route.ts` y `scripts/cs-crm-smoke.mjs` declaran `cs-crm-kit v1.1`. `components/cs/AttributionTracker.tsx` conserva la cabecera `cs-crm-kit v1` del archivo de origen. La versión instalada es **v1.1**.

No había kit ni otra integración de CRM en el repo. El alias `@/` apunta a `./*` (raíz), así que los archivos viven en `lib/cs/`, `components/cs/` y `app/api/lead/`, no bajo `src/`.

No se agregó honeypot ni `markFormStart` (se sigue la plantilla de instalación, no el bootstrap). `sendLead` corre después de la lógica existente (GTM y apertura de WhatsApp) y no cambia mensajes ni bloquea el envío.

## Formularios
| formId | Archivo | Página | Campos del form → CRM | Integraciones existentes |
|---|---|---|---|---|
| cotizacion-contacto | components/contacto/ContactForm.tsx | /contacto | nombre→name, empresa→company, email→email, telefono→phone, servicio→fields.servicio, material→fields.material, espesor→fields.espesor, cantidad→fields.cantidad, mensaje→fields.mensaje | GTM `contact_form_submit`; al enviar abre WhatsApp (`window.open` a `wa.me`) con el mensaje armado. No hay correo ni n8n. |
| cotizacion-whatsapp | components/ui/WhatsAppModal.tsx | todas (modal en el layout; la página del lead es la ruta donde se envía) | nombre→name, empresa→company, telefono→phone, servicio→fields.servicio, mensaje→fields.mensaje | GTM `whatsapp_form_submit`; al enviar abre WhatsApp y cierra el modal. No hay campo de correo ni n8n. |

El modal se abre desde el navbar (Cotizar / Solicitar Cotización), el hero, servicios, proceso y CTA de la home, el CTA de servicios y productos, nosotros y las tarjetas de WhatsApp de la home y de /contacto. Esos botones no son links `wa.me`: el lead sale al enviar este formulario.

## Links de contacto
| Tipo | Archivo | Ubicación |
|---|---|---|
| whatsapp | components/layout/Footer.tsx | pie, columna Contacto (todas las páginas con footer) |
| phone | components/layout/Footer.tsx | pie, columna Contacto (`tel:8183600414`) |
| whatsapp | components/home/Stats.tsx | home, bloque «Líneas de contacto» |
| phone | components/home/Stats.tsx | home, bloque «Líneas de contacto» |
| phone | components/home/ContactCTA.tsx | home, CTA final, «Teléfono directo» |
| phone | components/contacto/ContactoContent.tsx | /contacto, «Otros canales», «Teléfono directo» |
| whatsapp | components/contacto/ContactForm.tsx | /contacto, enlace «Abrir WhatsApp» del estado de éxito |

El footer es un Server Component: los dos anchors van en un componente cliente mínimo (`TrackedContactLink`) con el mismo texto, clases y `href`.

## No conectados (y por qué)
- Tarjeta WhatsApp de `components/home/ContactCTA.tsx` (home). El dato trae `https://wa.me/528115115660?...`, pero el clic hace `preventDefault` y abre el modal `cotizacion-whatsapp`. No navega a WhatsApp.
- Tarjeta WhatsApp de `components/contacto/ContactoContent.tsx` (`/contacto`, «Otros canales»). El `href` no es `wa.me`; el clic abre el mismo modal.
- Botones que solo abren ese modal y no son `wa.me` ni `tel:`: navbar desktop «Cotizar» y móvil «Solicitar Cotización» (`components/layout/Navbar.tsx`), hero «Solicitar Cotización» (`components/home/Hero.tsx`), «Solicitar Cotización» de servicios (`components/home/Services.tsx`), «Solicitar Cotización por WhatsApp» del proceso (`components/home/Process.tsx`), «Solicitar cotización» de nosotros (`components/nosotros/NosotrosContent.tsx`) y «Solicitar Cotización» de `components/servicios/ServiceCta.tsx` (páginas de servicios y productos).
- `window.open` a `wa.me` al enviar los dos formularios. Es la lógica de éxito que ya existía, no un `<a>`. El lead sale por `sendLead`; un `trackClick` extra duplicaría el evento.
- Enlaces `mailto:ventas@aamsa.com` en el footer, en Stats, en el proceso de la home y en /contacto. El kit solo rastrea WhatsApp y teléfono.
- `https://www.aamsa.com` en Stats, redes del footer y la dirección en Google Maps. No son `wa.me` ni `tel:`.
- Iframe de Google Maps en /contacto. No es un formulario del sitio.
- No hay botón flotante `wa.me`, `api.whatsapp.com` ni `whatsapp://`. El mapa automático del sitio anterior menciona Joinchat; este repo Next.js no lo incluye.
