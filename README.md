# HouseCam Web — sitio público y formulario de solicitudes

Sitio estático independiente del repositorio privado de HouseCam. Incluye un formulario que envía solicitudes a Telegram mediante un Cloudflare Worker. No requiere Node.js ni dependencias para publicar el sitio.

## Contenido

- `index.html`: página y formulario.
- `styles.css`: estilos, responsive y ajustes de legibilidad.
- `script.js`: menú, animaciones y año del footer.
- `contact.js`: envío del formulario al Worker.
- `assets/housecam-logo.png`: logo.
- `worker/`: código independiente para Cloudflare Workers.

## Probar localmente

Abrí `index.html` directamente o ejecutá `python -m http.server 8000` en esta carpeta y visitá `http://localhost:8000`.

## Configurar el bot de Telegram

1. Abrí Telegram y entrá a **@BotFather**.
2. Creá un bot con `/newbot` (si todavía no lo hiciste) y guardá el token que te entrega.
3. Abrí una conversación con el bot nuevo y enviá `/start`.
4. Para obtener tu `chat_id`, abrí en el navegador `https://api.telegram.org/bot<TU_TOKEN>/getUpdates` (reemplazá el texto entre <> por el token; no compartas esa URL). Buscá `message` → `chat` → `id`.
5. Si `result` aparece vacío, mandale otro mensaje al bot y consultá de nuevo.

**No guardes el token en archivos del sitio ni lo subas a GitHub.**

## Crear un Worker nuevo en Cloudflare (recomendado: panel web)

1. Ingresá a [Cloudflare Dashboard](https://dash.cloudflare.com/).
2. En el menú, abrí **Workers & Pages**.
3. Elegí **Create application** → **Create Worker** (el texto puede variar) y creá uno llamado `housecam-requests`.
4. Una vez creado, abrí **Edit code**.
5. Reemplazá el código de ejemplo por el contenido completo de `worker/src/index.js` y guardá con **Deploy**.
6. En el Worker, abrí **Settings** → **Variables and Secrets** (o **Variables**).
7. Agregá estas variables como *Secrets*:
   - `TELEGRAM_BOT_TOKEN`: token del bot nuevo.
   - `TELEGRAM_CHAT_ID`: tu chat ID.
8. Agregá `ALLOWED_ORIGIN` como variable de texto. Debe ser el origen público exacto del sitio, por ejemplo `https://TU-USUARIO.github.io`. No agregues barra final ni `/housecam-web/`. Si usás dominio propio, colocá `https://tudominio.com`.
9. Guardá los cambios y volvé a desplegar si Cloudflare lo solicita.
10. Copiá la URL pública del Worker, por ejemplo `https://housecam-requests.TU-CUENTA.workers.dev`.

### Alternativa con Wrangler

Desde una terminal, dentro de `worker/`:

```bash
npm install -g wrangler
npx wrangler login
```

Editá `worker/wrangler.toml` y reemplazá `ALLOWED_ORIGIN` por el origen del sitio, sin barra final. Después ejecutá:

```bash
npx wrangler secret put TELEGRAM_BOT_TOKEN
npx wrangler secret put TELEGRAM_CHAT_ID
npx wrangler deploy
```

Wrangler pedirá los secretos de forma interactiva. No los escribas en `wrangler.toml`.

## Conectar el formulario

1. Abrí `contact.js`.
2. Reemplazá `https://REEMPLAZAR-POR-TU-WORKER.workers.dev` en `API_ENDPOINT` por la URL real del Worker.
3. Guardá y subí `contact.js` actualizado al repositorio público.
4. En GitHub, abrí el sitio publicado y probá enviar una solicitud real.
5. Confirmá que el mensaje llegue al chat de Telegram. También comprobá que una solicitud inválida no se acepte.

## Publicar en GitHub Pages

1. Creá un repositorio público independiente, por ejemplo `housecam-web`.
2. Subí el contenido de esta carpeta a la raíz del repositorio (incluida la carpeta `worker`, aunque no es servida como backend por Pages).
3. En **Settings → Pages**, elegí **Deploy from a branch**, rama `main`, carpeta `/(root)`.
4. Esperá la publicación y anotá el origen exacto de la URL. Para un repositorio de proyecto, la URL visible puede incluir `/housecam-web/`, pero el origen CORS sigue siendo solo `https://TU-USUARIO.github.io`.
5. Verificá que `ALLOWED_ORIGIN` coincida exactamente con ese origen.

## Seguridad y alcance

- El token del bot y el chat ID permanecen como Secrets en Cloudflare; nunca llegan al navegador.
- El Worker valida origen, método, tipo de contenido, tamaño aproximado, campos, correo, motivo, longitudes y un campo señuelo anti-bots.
- Se aplica un tiempo mínimo de llenado como mitigación básica de spam. No es una protección avanzada ni reemplaza Cloudflare Turnstile o rate limiting.
- Las solicitudes no se guardan en una base de datos: se reenvían a Telegram.
- Mientras `API_ENDPOINT` conserve el valor de ejemplo, el formulario mostrará que todavía no está conectado.
