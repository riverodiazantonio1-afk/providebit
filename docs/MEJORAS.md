# Mejoras de diseño (diciembre de 2026)

Registro de lo que se decidió y se hizo en la revisión del sistema de diseño y de la
web (PR #12). El sistema visual vigente está en [`DESIGN.md`](../DESIGN.md), y el
contexto del producto, en [`PRODUCT.md`](../PRODUCT.md).

## 1. Sistema de diseño (artefacto «Design System»)

Revisado con la skill Impeccable en cuatro pasos:

1. **Contradicciones resueltas** entre tokens, componentes y la guía de uso.
2. **Paleta**: se descartó «Barro cocido» y se adoptó la **Noche de Abraham**
   (azul noche, papel, oro de la zarza, barro). La zarza dorada y el sufrimiento
   quedan como piedra de toque de la marca.
3. **Componentes y tokens para la web**: Botón, Campo de texto, Encabezado web y Cita.
   Los tokens se exportan a `design/tokens.json`.
4. **Pulido**:
   - Se eliminan los *eyebrows*. El rótulo *overline* queda solo para rótulos breves, nunca encima de un titular.
   - Se quitan los números de sección.
   - Las flechas son iconos dibujados, no caracteres.
   - Selección, cursor de texto, foco y subrayados siguen la paleta.

## 2. Tokens en la web

- `design/tokens.json` → `scripts/build-tokens.mjs` → `app/tokens.css` (`npm run tokens`).
  Se carga en `app/layout.tsx` antes de `globals.css`.
- Variables antiguas renombradas: `--cream` → `--paper`, `--ink-dark` → `--night`, etc.
- Accesibilidad: foco visible por contexto (barro, oro claro sobre noche, papel sobre barro),
  objetivos de 44 px, campos con borde `--field-border` y estado de error `--error`.

## 3. Emblemas

- Generados en otra sesión, en el MacBook, con un modelo de imágenes. Están en la rama
  `emblemas-generados`, carpeta `design/emblemas/`, y cada PNG lleva el `.json` de su prompt.
- Vectorizados con vtracer (`scripts/emblemas/`); qué variante se usa lo dice
  `design/emblemas/seleccion.json`.
- Dibujados a mano en SVG: la lucerna romana (Palabra), el ambón (Conferencias),
  la estrella y la constelación de Abraham.
- Se pintan con CSS mask (componente `Emblem`) para heredar el color.

## 4. Láminas ilustradas

Pedidas en el estilo de la lámina de la Sagrada Familia. Los originales están en
`emblemas-generados:design/ilustraciones/`.

- «Dios proveerá» (Gn 22,8): Abraham anciano e Isaac con la leña; el carnero al fondo.
- Abraham de noche ante su tienda (Gn 15,5): se recortó el marco y se añadieron estrellas.
- El sembrador (Mt 13,3).

## 5. Rediseño de la web: «Credencial del peregrino»

Motivo: la web quedaba «simplona», con grandes vacíos de papel y solo texto.
Se eligió, entre tres estructuras, la de la **credencial del peregrino**. Referentes
consultados: The Lamp, Public Domain Review, Image Journal, Comment, Solesmes, Bose,
Acantilado y Church Life Journal.

- **Portada**: foto nocturna y la credencial con cinco sellos y la casilla libre «Tu sello».
- **Sendero de etapas**: línea punteada dorada con un sello por sección.
- **Proyectos**: sello estampado sobre cada foto.
- **La asociación**: lámina de Gn 22,8 y la vasija de barro con 2 Co 4,7.
- **Principios**: página de cinco sellos.
- **Misión y visión**: Abraham bajo las estrellas, sobre noche, con Gn 15,5.
- **Formas de servir**: lámina del sembrador y lista con emblemas, sin cajas.
- **Donación**: la credencial de nuevo, con la casilla del visitante libre.
- **Páginas interiores**: cabecera con la foto nocturna y el sello de cada página. En la
  de agradecimiento, la credencial aparece con el sello del donante ya estampado y la
  lámina del sembrador.

## 6. Pull requests

- **#12**: todo lo anterior. Se fusiona en `main` para publicarlo en GitHub Pages.
- **#11**: rediseño alternativo con Hallmark hecho en otra sesión. Cerrado sin fusionar;
  su rama se conserva.

## 7. Pendiente

- Next.js 16.4.3 tiene una vulnerabilidad conocida: conviene actualizarlo en un cambio aparte.
- En la lámina de Gn 22,8 faltan las estrellas del amanecer y el carnero enredado en la zarza.
- El almacén del artefacto del sistema de diseño conserva aún las imágenes de la paleta Barro.
