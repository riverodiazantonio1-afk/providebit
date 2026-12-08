# DESIGN.md · Providebit

Sistema visual de providebit.es. Fuente de verdad de los tokens: el artefacto
«Design System» de Providebit (https://claude.ai/artifact/UzEo8SLkMSLKefmbydhz2h),
copiado en `design/tokens.json` y convertido en `app/tokens.css` con `npm run tokens`.
Nunca escribas colores, espaciados ni radios sueltos: usa siempre las variables.

## Idea

**La noche de Abraham y la credencial del peregrino.** Abraham salió de su tierra
(Gn 12,1), miró las estrellas (Gn 15,5) y confió en que «Dios proveerá» (Gn 22,8),
que es lo que significa *Providebit*. La web se recorre como la credencial
de un peregrino: cada sección es una etapa sellada, y la última casilla, la del
visitante, es donar. La zarza dorada y el sufrimiento son la piedra de toque.

Sencillo, pero no simplón: pocos elementos, cada uno con significado bíblico o del
carisma, y ningún vacío de solo texto.

## Color: paleta Noche de Abraham

| Token | Valor | Uso |
|---|---|---|
| `--paper` | #F3EFE6 | Fondo general |
| `--paper-light` | #FBF9F4 | Superficies, tarjetas, interior de sellos y credencial |
| `--ink` | #1B1E2B | Texto |
| `--ink-muted` | #494C5B | Texto secundario |
| `--night` | #1C2140 | Secciones oscuras, cabeceras, pie |
| `--brown` | #8B5E40 | Acción (botones), bloque de donación, referencias bíblicas |
| `--gold` | #B8913F | Emblemas, sellos, sendero, filetes (`--rule`) |
| `--gold-light` | #E0BF73 | Oro sobre noche: acentos, foco, sellos en oscuro |
| `--line` / `--stone` | #C9C4B6 / #8A8577 | Bordes y bordes de campos |
| `--olive` / `--brick` | #3F5E45 / #9B3426 | Éxito / error |

Reglas: el oro nunca es color de texto largo sobre papel (solo emblemas, sellos y
filetes). Sobre noche, el acento es `--gold-light`. `--veil` oscurece la foto nocturna.

## Tipografía

- **Commissioner Flared**: titulares (remate máximo), peso regular, interletraje ceñido.
- **Commissioner**: texto (remate suave al 30 %); la cursiva se usa para citas bíblicas.
- Escala y alturas de línea: variables `--text-*`, `--leading-*`, `--weight-*`, `--tracking-*`.
- Citas: cursiva; referencia abreviada al final, en `--brown` (`--gold-light` sobre noche): «…» (Gn 22,8).
- **Prohibido**: rótulos o *eyebrows* encima de un titular, y numerar secciones (01, 02…).

## Espacio y forma

- Espaciado `--space-1`…`--space-10` (4–88 px); márgenes fluidos `--gutter`, `--gutter-wide` y `--section-y`.
- Radios: `--radius-xs` 2 px, `--radius-sm` 4 px, `--radius-round` para sellos.
- Objetivos táctiles de al menos `--target-min` (44 px).
- Sombras solo con desplazamiento y desenfoque (la credencial); nada de sombras duras.

## Emblemas (`public/emblemas/`)

Siluetas planas en el estilo de la zarza del logo. Se pintan con CSS mask
(componente `Emblem`) y toman el color del texto: oro sobre papel y oro claro sobre noche.

| Emblema | Significado | Dónde |
|---|---|---|
| `zarza` | La llamada (Éx 3,2) | Sello de Proyectos, credencial |
| `amor` | Corazón con espinas y llama | Principio 1, Padres Católicos, contacto |
| `palabra` | Lucerna romana (Sal 119,105) | Principio 2, sello de La asociación |
| `espiritu` | Paloma que desciende | Principio 3, Te receto un Santo |
| `servicio` | Jarra, jofaina y toalla (Jn 13) | Principio 4, Sagrada Familia, junta |
| `esperanza` | Ancla y cruz (Heb 6,19) | Principio 5, textos legales |
| `contenidos`, `formaciones`, `articulos`, `conferencias` | Libro con pluma, manos con vela, rosario, ambón | Formas de servir, proyectos |
| `estrella` | La promesa de Gn 15,5 | Sello de Misión |
| `mateo`, `marcos`, `lucas`, `juan` | Tetramorfos: hombre alado, león, toro y águila | Campaña de los Evangelios de Don Dolindo (`Evangelistas`) |
| `vasija` (dos colores, `<img>`) | Tesoro en vasijas de barro (2 Co 4,7) | La asociación |
| `constelacion` (oro claro, `<img>`) | Constelación de Abraham | Reserva |

Origen: los PNG generados están en la rama `emblemas-generados` (`design/emblemas/`,
cada uno con su `.json` de prompt). `design/emblemas/seleccion.json` dice qué
variante se usa y cómo se vectoriza (`scripts/emblemas/generar.py`). `palabra`,
`conferencias`, `estrella` y `constelacion` están dibujados a mano en SVG.

## Láminas ilustradas (`public/images/`)

Grabado de línea fina con rellenos planos en oro ocre, barro y azul noche sobre crema,
en el estilo de `san-jose-providebit.png`. Siempre dentro del marco `.artwork`
(papel claro, filete, cartela con cita y referencia).

| Lámina | Cita | Dónde |
|---|---|---|
| `dios-proveera.jpg` | Gn 22,8 | Home, La asociación |
| `abraham-noche.jpg` | Gn 15,5 | Home, Misión (sobre noche) |
| `san-jose-providebit.png` | Ite ad Ioseph | Home, Sagrada Familia |
| `sembrador.jpg` | Mt 13,3 | Home, Formas de servir; Agradecimiento |

Las JPEG llevan el prompt de generación incrustado (comentario JPEG). Los originales
están en la rama `emblemas-generados`, carpeta `design/ilustraciones/`.

## Componentes de la credencial

- **`Sello`** (`app/components/Sello.tsx`): disco de papel con doble aro dorado y el
  emblema, girado unos grados (`tilt`). Al entrar en pantalla se estampa una sola vez
  (animación por scroll, `animation-timeline: view()`). Se respeta
  `prefers-reduced-motion` y, sin soporte, el sello aparece quieto.
- **`Credencial`** (`app/components/Credencial.tsx`): hoja con cinco sellos y la casilla
  libre «Tu sello», que enlaza a la donación. Con `completed`, la casilla aparece
  sellada (página de agradecimiento). Está en la portada, en la donación y en el
  agradecimiento.
- **Sendero de etapas** (`.etapa` + `.etapaSello`): línea punteada dorada por el margen
  izquierdo (≥1000 px) con un sello por sección. En móvil, el sello encabeza la sección.
- **`PageHeader`**: cabecera de las páginas interiores sobre la foto nocturna, con un
  sello grande (`sello`) o la credencial (`aside`).
- **`Emblem`**: emblema suelto, decorativo (`aria-hidden`).
- **`Evangelistas`**: los cuatro sellos del tetramorfos con su nombre; signo de la campaña de Don Dolindo.
- **`Meta`**: tarjeta de campaña (recaudado, barra, botón). Datos en `data/campanas.json`.
- **Cabecera `variant="noche"`**: noche lisa, sin la foto de Abraham, para páginas cuyo signo propio va en la cabecera (la campaña lleva los cuatro sellos).

## Composición

- Alternar papel y noche. Cada sección tiene su imagen con sentido: sello, lámina o
  fotografía. Nada de bloques de solo texto ni de filas de tarjetas iguales como
  estructura de la página.
- Principios: página de sellos de 5 columnas (2 en tableta, 1 en móvil).
- Formas de servir: lista sin cajas, separada por filetes, junto a la lámina.
- Botones: primario en barro; sobre noche o barro, `buttonLight` y `buttonGhost`.
- Superficies del navegador tematizadas: selección en oro claro, cursor de texto en barro,
  foco en barro (oro claro sobre noche).
