# Autonomo IA — Landing

Landing page de [guillers.es](https://guillers.es): servicio de automatizaciones IA y asistentes conversacionales por WhatsApp para PYMES.

Estado documentado: 19 de octubre de 2026. La versión publicada corresponde a la rama `main`.

## Stack

- React 18 + Vite 6
- ES modules, sin framework CSS (CSS custom properties + inline styles)
- Tipografías: fuentes del sistema (sin Google Fonts)
- Audiencia: medidor propio opcional sin cookies; Google Search Console se utiliza aparte para SEO.
- Formulario: POST directo desde el navegador al webhook autoalojado de n8n
- Deploy: Easypanel (auto-deploy desde GitHub) + alternativa Nginx en VPS

## Estructura

```
.
├── src/
│   ├── components/   # Hero, Features, Stats, FAQ, ContactForm, Footer
│   ├── App.jsx       # Navbar + WhatsAppButton + layout
│   ├── main.jsx      # Entry point
│   └── styles.css    # Design tokens + responsive
├── public/           # Assets servidos tal cual: og-image, logo, favicons,
│                     # robots.txt, sitemap.xml, llms.txt
├── deploy/           # nginx.conf + DEPLOY.md
├── index.html        # SEO meta + JSON-LD
├── vite.config.js
└── package.json
```

## Desarrollo

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # output → dist/
npm run preview    # sirve el build en local
```

En desarrollo, el proxy de Vite redirige `/api/contact` al webhook de n8n para evitar CORS. En producción, el formulario hace POST directo a `https://n8n.guillers.es/webhook/contacto-landing`; el webhook debe admitir el origen `https://guillers.es`. No hay un proxy de formulario desplegado. El 19 de octubre de 2026 se comprobó un envío real desde la web: el formulario mostró «Recibido» y llegó la notificación de nuevo cliente por Telegram.

### Variables de entorno

Opcionalmente, crea `.env.local` para cambiar la URL del webhook en el build. Las variables `VITE_` quedan expuestas al navegador: no pongas contraseñas ni tokens en ellas.

```
VITE_N8N_WEBHOOK_URL=https://n8n.guillers.es/webhook/contacto-landing
```

## SEO

- Meta tags primarios (title, description, canonical, robots, theme-color)
- Open Graph + Twitter Cards con imagen 1200×630
- JSON-LD: `ProfessionalService`, `WebSite`, `Service` (con `OfferCatalog`), `FAQPage`
- `sitemap.xml` y `robots.txt` con allowlist de crawlers de IA (GPTBot, ClaudeBot, PerplexityBot, etc.)
- `llms.txt` en formato Markdown para Answer Engine Optimization

Google Search Console: la propiedad de dominio `guillers.es` está verificada, el sitemap fue aceptado y se detectaron tres URL (`/`, `/privacidad`, `/aviso-legal`). La página principal figura como indexada. La indexación de las otras páginas depende de Google; el sitemap aceptado no garantiza su indexación.

### Páginas de soluciones

- [Reservas por WhatsApp para peluquerías y estética](https://guillers.es/reservas-whatsapp-peluquerias)
- [Asistente de WhatsApp para inmobiliarias](https://guillers.es/asistente-whatsapp-inmobiliarias)

Ambas se prerenderizan y están enlazadas desde la portada y listadas en el sitemap. Los contadores pueden distinguirlas mediante etiquetas fijas de página, sin recoger URL ni cadenas de consulta.

## Privacidad y proveedores

- El formulario envía los datos al webhook autoalojado de n8n. La ubicación del servidor, las copias de seguridad, la retención de ejecuciones y los accesos deben mantenerse documentados.
- Google Analytics se eliminó de la web. No se solicita ningún script de Google ni se transfieren datos a proveedores de analítica.
- Google Fonts se eliminó para evitar una conexión de terceros antes de una decisión del visitante.
- WhatsApp/Meta, correo, hosting y cualquier proveedor de IA pueden implicar transferencias internacionales. Antes de usarlos con datos personales hay que registrar país de tratamiento, encargado/subencargados, contrato y mecanismo de transferencia.
- No se debe publicar aquí ningún token, contraseña ni secreto de autenticación del webhook. El navegador envía la solicitud sin una credencial Basic; la protección contra abuso y la configuración de acceso del webhook se gestionan en n8n y en la infraestructura.

## Estadísticas de audiencia

La portada y las páginas de soluciones pueden medir cargas visibles, secciones visibles durante al menos 700 ms en la zona central de la pantalla y clics en controles principales. Son recuentos agregados, no visitantes únicos ni recorridos individuales. No registra texto, formularios, URL de destino, IP, identificadores o cookies en la base de estadísticas. Los registros de acceso del alojamiento son independientes de estos contadores. Respeta GPC y DNT y muestra un aviso informativo no bloqueante mientras la medición está habilitada.

En EasyPanel, monta un volumen **privado y persistente** y escribible por la app en `/data/audience`, con una sola réplica, y añade `ANALYTICS_DATA_DIR=/data/audience`. Usa `npm start`; en el dominio principal el origen por defecto es `https://guillers.es`. La alternativa Nginx estática no recopila estadísticas sin encaminar `/api/audience` al servicio Node del mismo dominio. Excluye esa ruta de los logs de acceso rutinarios del proxy si están habilitados; no añadas registros de peticiones ni de cuerpos al medidor.

Sin la variable de entorno, el sitio funciona con la medición desactivada y no muestra el aviso. No montes los datos dentro de `dist`. Se conservan solo contadores diarios de los últimos 90 días y no hay un endpoint público de lectura. Desde el terminal del servicio: `npm run stats -- 30` (últimos 30 días completos, hora de Andorra). Para navegadores contados una sola vez en el mes calendario de Andorra, ejecuta `npm run stats -- --month` (mes en curso, incluye hoy) o añade un mes `AAAA-MM`. `monthlyBrowsers` solo refleja navegadores que eligieron participar ese mes; el dato existe desde el despliegue, no se reconstruye y no corresponde a personas únicas. Solo se guarda el mes en el navegador; al servidor llega un incremento anónimo. Los informes muestran `aiRequests` y `aiReferrals` cuando hay datos. El primer grupo cuenta respuestas HTML de la portada y las soluciones a agentes que se declaran como OAI-SearchBot, GPTBot o ChatGPT-User. No verifica la identidad del agente y no cuenta eso como una visita. El segundo grupo cuenta cargas con procedencia reconocible de asistentes, sin enviar la URL de referencia ni otros parámetros. Una llegada no prueba que haya sido humana y las visitas sin señal quedan sin clasificar. La métrica de visitas cuenta cargas visibles; una persona puede entrar más de una vez. Las secciones se cuentan como máximo una vez por carga. Una pregunta de FAQ y la entrega satisfactoria del formulario no son lo mismo que un clic: el registro mide clics, no conversiones ni lectura efectiva.

## Deploy

### Easypanel (actual)

Configurado como servicio tipo App con auto-deploy desde la rama `main`:

- Repositorio: `guillesrl/ai-autonomoia` · Rama `main`
- Install Command: `npm install`
- Build Command: `npm run build`
- Start Command: `npm start` (sirve el contenido estático de `dist/`)
- Node fijado a 20 vía `.nvmrc`

Cada push a `main` dispara un build + redeploy automático.

Tras un cambio del formulario, comprueba tanto la respuesta en la web como la recepción real en n8n o Telegram. Una respuesta visual de éxito, por sí sola, no confirma la entrega al flujo.

### Alternativa: Nginx en VPS

Ver [`deploy/DEPLOY.md`](./deploy/DEPLOY.md). Resumen:

```bash
npm run build
rsync -avz --delete ./dist/ USER@HOST:/var/www/guillers.es/dist/
```

Nginx sirve `dist/` con HTTPS (Let's Encrypt), HSTS, CSP, gzip y cache headers optimizados (1 año immutable para assets con hash, HTML siempre fresco).

## Licencia

Propietario — uso interno de Autonomo IA.
