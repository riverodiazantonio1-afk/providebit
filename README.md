# providebit.es

Sitio web de la Asociación Cultural Providebit, construido con [Next.js](https://nextjs.org) y publicado como web estática en GitHub Pages.

## Estructura

```
app/
  layout.tsx            # Estructura común: menú, pie de página y aviso de cookies
  globals.css           # Estilos de toda la web, ordenados por secciones
  page.tsx              # Página de inicio (los textos de proyectos y principios están al principio del archivo)
  contacto/             # Página y formulario de contacto
  junta-directiva/      # Página de la junta directiva (lista de miembros al principio del archivo)
  aviso-legal/, politica-privacidad/, politica-cookies/   # Páginas legales
  tokens.css            # Tokens del sistema de diseño (generado: npm run tokens)
  components/           # Piezas reutilizables (menú, pie, cookies, cabeceras, tarjeta de proyecto, iconos, sellos y credencial)
  lib/
    site.ts             # Datos de la asociación (correo, NIF, dirección) y enlaces del menú
    legal.tsx           # Textos de las páginas legales
public/                 # Imágenes y recursos estáticos (incluye CNAME con el dominio)
  brand/                # Logos oficiales en SVG (del sistema de diseño)
  fonts/                # Fuente de la marca: Commissioner (texto, cursiva y Flared para titulares)
  emblemas/             # Emblemas dorados en SVG (se pintan con CSS mask)
  images/               # Fotos de proyectos y láminas ilustradas
design/                 # tokens.json y selección de emblemas
scripts/                # build-tokens.mjs y vectorización de emblemas
docs/MEJORAS.md         # Historial de mejoras de diseño
.github/workflows/      # Publicación automática en GitHub Pages
```

### Sistema de diseño

La web sigue el sistema de diseño de Providebit
(https://claude.ai/artifact/UzEo8SLkMSLKefmbydhz2h): paleta Noche de Abraham,
tipografía Commissioner, emblemas dorados y láminas ilustradas.

- **[`DESIGN.md`](DESIGN.md)**: reglas visuales, emblemas, láminas y componentes de la credencial.
- **[`PRODUCT.md`](PRODUCT.md)**: para quién es la web y qué debe conseguir.
- **[`docs/MEJORAS.md`](docs/MEJORAS.md)**: historial de mejoras y decisiones.

Los tokens viven en `design/tokens.json`; `npm run tokens` genera `app/tokens.css`
(`--paper`, `--night`, `--gold`, `--brown`, `--space-*`, `--radius-*`…). Usa siempre
esas variables, no colores sueltos.

Piezas de la credencial: `app/components/Sello.tsx`, `Credencial.tsx`, `Emblem.tsx` y
`PageHeader.tsx`. Emblemas en `public/emblemas/` (cómo se regeneran: `scripts/emblemas/`).

### Cambios habituales

- **Correo, dirección o NIF**: `app/lib/site.ts` (se actualiza en toda la web).
- **Añadir o editar un proyecto**: lista `projects` en `app/page.tsx`. Si el proyecto tiene web, añade `link` y la tarjeta enlazará a ella.
- **Miembros de la junta**: lista `board` en `app/junta-directiva/page.tsx`.
- **Textos legales**: `app/lib/legal.tsx`.
- **Campañas de donación** (p. ej. `/don-dolindo/`): objetivo, enlace de pago de Stripe y
  aportaciones recibidas por otras vías en `data/campanas.json`.

### Contador de donaciones

GitHub Pages solo sirve archivos estáticos, así que el total no se calcula en la web:
cada 15 minutos se ejecuta el flujo «Publicar en GitHub Pages» (`.github/workflows/deploy.yml`),
que lanza `scripts/campanas.mjs`. El script suma en Stripe los pagos completados con el
enlace de pago de cada campaña (`enlacePago`) más `otrasAportaciones`, y la web se vuelve
a publicar solo si el total ha cambiado.

Quién lanza el flujo cada 15 minutos:

- **cron-job.org** (lo que funciona de verdad). La tarea programada propia de GitHub
  (`schedule`) no llegó a ejecutarse nunca, así que desde el 8 de diciembre de 2026 un
  cronjob externo llama a la API de GitHub para lanzar el flujo con el parámetro
  `comprobar`, que hace que solo publique si algo ha cambiado.
- La tarea `schedule` de GitHub sigue en el flujo por si algún día empieza a funcionar.
- Lanzado a mano desde **Actions → Publicar en GitHub Pages → Run workflow** (sin marcar
  «comprobar»), publica siempre. Sirve para forzar la actualización.

Requisitos:

1. En Stripe, un **enlace de pago propio de la campaña** («el cliente elige el importe»,
   redirigiendo a `https://providebit.es/agradecimiento-donacion/`). Su URL va en `enlacePago`
   y su id (`plink_…`) en `paymentLinkId`.
2. Una **clave restringida** de Stripe con permiso de *lectura* en «Checkout Sessions» y
   «Payment Links», guardada en GitHub como secreto `STRIPE_KEY`
   (Settings → Secrets and variables → Actions).

3. Un **token de GitHub** *fine-grained* llamado «cron contador» (Settings → Developer
   settings → Personal access tokens → Fine-grained tokens), con acceso solo a este
   repositorio y permiso **Actions: Read and write**. Se creó sin caducidad. No se guarda
   en el repositorio: solo está dentro del cronjob de cron-job.org.
4. En **cron-job.org** (cuenta de Antonio), el cronjob «Contador Don Dolindo»:
   - URL: `https://api.github.com/repos/riverodiazantonio1-afk/providebit/actions/workflows/deploy.yml/dispatches`
   - Cada 15 minutos, método **POST**.
   - Cabeceras: `Authorization: Bearer <token>`, `Accept: application/vnd.github+json`,
     `X-GitHub-Api-Version: 2022-11-28`, `Content-Type: application/json`.
   - Cuerpo: `{"ref":"main","inputs":{"comprobar":"true"}}`
   - Respuesta correcta: **204 No Content**.

Las devoluciones no se restan automáticamente: si hay alguna, ajusta `otrasAportaciones`.

#### Si el contador no se actualiza

1. Fuerza la publicación con **Run workflow** en Actions. Si así se actualiza, el
   problema está en el cronjob.
2. En cron-job.org, abre el **Historial** del cronjob:
   - **401**: el token está mal escrito, falta el espacio tras `Bearer` o se ha borrado.
   - **403 / 404**: al token le falta el permiso *Actions: Read and write* o el acceso a
     este repositorio.
   - Para cambiar el token: crea uno nuevo en GitHub, pégalo en la cabecera
     `Authorization` del cronjob (Editar → Avanzado) y borra el antiguo.
3. En Actions, mira el paso «Recaudación de las campañas» de la última ejecución: debe
   decir `don-dolindo: X € de 2100 € (N donaciones con Stripe)`. Si aparece el aviso
   «no se pudo consultar Stripe», revisa el secreto `STRIPE_KEY`.
4. Si la campaña cambia de enlace de pago, actualiza `enlacePago` y `paymentLinkId` en
   `data/campanas.json`.

## Publicación

Cada vez que se suben cambios a la rama `main`, GitHub Actions compila la web
(`npm run build`, que genera la carpeta `out/`) y la publica en GitHub Pages,
servida en https://providebit.es.

## Desarrollo local (opcional)

Requisitos: Node.js 22 o superior.

| Comando         | Descripción                                          |
|-----------------|------------------------------------------------------|
| `npm install`   | Instala las dependencias                             |
| `npm run dev`   | Vista previa en http://localhost:3000                |
| `npm run build` | Genera la web estática en `out/`                     |
| `npm start`     | Sirve la carpeta `out/` para revisarla               |
