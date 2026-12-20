# Invitalier — Memoria de diseño (RA2)

**Autor:** Victor Alcrudo
**Web publicada:** https://krudoner.github.io/RA2_Invitalier_Victor_Alcrudo/
**Figma:** https://www.figma.com/design/Tps4C0NrRBh5st2RvmlTJV/Invitalier-%E2%80%93-Dise%C3%B1o?node-id=0-1&t=nQ8sLY1XWcSFGVNl-1
**Exportación original del MCP:** [`/mcp-export`](mcp-export/), sin modificar desde el primer commit.

### Cómo verlo en local
No hace falta instalar nada ni compilar. Basta con abrir `index.html` en el navegador o usar la extensión *Live Server* de VS Code. Tailwind se carga desde su CDN y su configuración está en `js/tailwind.config.js`.

### Estructura del repositorio
```
index.html            Home
colecciones.html      Catálogo de colecciones
configurador.html     Formulario para configurar la invitación
css/tokens.css        Solo custom properties (sistema de diseño)
css/styles.css        Fuentes, base, componentes y layout
js/menu.js            Menú móvil (único JavaScript propio)
js/tailwind.config.js Tema de Tailwind apuntando a mis tokens
img/  fonts/          Recursos locales
mcp-export/           Salida original del Figma MCP (no se toca)
docs/captures/        Imágenes de esta memoria
docs/referencia-ia/   Versiones HTML intermedias generadas con Gemini
```

---

## 1. Usuario y contexto
Invitalier vende invitaciones de boda digitales. Los usuarios son parejas que preparan su boda. La mayoría llega desde el **móvil**, a menudo desde un enlace compartido o una red social, y en ratos cortos. Lo primero que necesitan encontrar es:
1. Qué es el producto y cuánto cuesta.
2. Las colecciones, para ver si el estilo les encaja.
3. Un camino claro para empezar: el configurador.

---

## 2. Proceso de trabajo
Resumen de cómo se ha construido la web, en orden. Las decisiones que cambié a medio camino están explicadas aquí, y el historial de commits sigue los mismos pasos.

| Paso | Qué hice | Resultado | Commits |
|---|---|---|---|
| 1 | **Exporté el diseño con el Figma MCP**, usando Claude como asistente | 20 archivos **React + Tailwind** (`.jsx`), uno por frame | `first commit` (solo `/mcp-export`) |
| 2 | Pasé esos `.jsx` a **Gemini** para tenerlos en HTML | 2 páginas **HTML + Tailwind** | Guardadas en `docs/referencia-ia/` |
| 3 | Empecé a adaptar ese HTML con **Tailwind instalado por npm** | No servía, por dos motivos: Tailwind instalado necesita **compilar** (la práctica lo prohíbe), y el código traía los valores escritos a mano en cada clase (`bg-[#2d2d2d]`, `px-[20px]`), lo que incumple los tokens | Descartado, sin commit |
| 4 | **Reescribí la web en HTML semántico + CSS propio con tokens**, con ayuda de Claude. Para los formularios y el menú móvil usé **Bootstrap**, que es la opción por defecto del enunciado | Sistema de diseño, 3 páginas, Grid y Flexbox | `Fase 1: …` y `Fase 2: …` |
| 5 | **Cambié Bootstrap por Tailwind por CDN** | El mismo papel limitado (solo campos de formulario), pero tematizado del todo con mis tokens. El menú pasa a `js/menu.js` | `Sustituye Bootstrap por Tailwind…` |

### Por qué cambié Bootstrap por Tailwind
- **El profesor permitía Tailwind en lugar de Bootstrap**, y el proyecto ya venía de Tailwind (el MCP y Gemini lo generaron así).
- **Por CDN no hay que compilar nada**, así que cumple el requisito de web estática.
- **Se tematiza mejor.** En Bootstrap, cambiar `--bs-primary` no bastaba: los botones, el foco de los campos y las casillas marcadas seguían en azul, porque Bootstrap compila esos colores dentro de cada componente, y había que sobrescribirlos uno a uno. En Tailwind sustituyo su tema entero por mis tokens (`js/tailwind.config.js`): los únicos colores y espaciados que existen son los míos, así que es imposible saltarse el sistema.
- **Menos dependencia.** El menú móvil lo hacía el JavaScript de Bootstrap (≈ 80 KB). Ahora son unas 30 líneas propias que además cierran el menú con Escape.

### Lo que no cambia
En los dos casos la librería tiene un papel **mínimo**: el layout, los componentes y los estados son CSS propio en `styles.css`, como pide la práctica.

---

## 3. Informe de revisión del código del MCP
Comparación entre `/mcp-export` y el código final.

| # | Dónde | Qué generó el MCP | Consecuencia para el usuario | Cómo se ha corregido y por qué |
|---|---|---|---|---|
| 1 | Todos los `.jsx` | Componentes **React + Tailwind**, que necesitan compilación | No funciona en GitHub Pages como web estática | Reescrito en HTML + CSS propio, que es lo que pide la práctica |
| 2 | Todos los `.jsx` | Colores escritos en cada clase: `text-[color:var(--texto-principal-\/-negro-carbón,#2d2d2d)]`, más de 1.200 veces | Cambiar un color obliga a tocar cientos de líneas, y es fácil dejar inconsistencias | Tokens por rol en `tokens.css` (`--color-texto`, `--color-acento`…) |
| 3 | Tipografía | **20 tamaños distintos** (10, 11, 12, 13, 14, 15, 16, 18, 20, 22…) | Jerarquía visual poco clara. Los textos de 10–11 px se leen mal en móvil | Escala de 9 pasos `--text-xs`…`--text-5xl`, con mínimo de 12 px |
| 4 | Espaciado | Valores sueltos: `gap-[9px]`, `p-[15.13px]`, `gap-[41px]`, `py-[185px]`… | Ritmo vertical irregular | Escala `--space-1`…`--space-11` en base 4 px, en `rem` |
| 5 | Imágenes | `src="https://www.figma.com/api/mcp/asset/…"` | Son URLs temporales: al caducar, la web se queda sin imágenes | Imágenes descargadas a `/img` en `.webp` |
| 6 | Color / contraste | Dorado `#c5a880` usado como texto sobre crema, y `#86693d` sobre fondo negro | Contraste de 2,2:1 y 2,7:1, por debajo del mínimo de 4,5:1 (WCAG AA) | Tokens separados: `--color-acento` (solo fondos) y `--color-acento-texto` / `--color-acento-texto-inverso` |
| 7 | Formularios | Placeholder `#c4c4c4` | Contraste de 1,7:1: casi invisible | `--color-placeholder` = `#6e6e6e` (4,9:1) |
| 8 | Layout (`home-desktop.jsx`, `colecciones-desktop.jsx`) | Unas 280 veces `absolute` y medidas fijas (`w-[115px]`, `left-[4px]`, `w-[350px]`) | Se rompe en cualquier ancho distinto del frame de 1440 o 390 px | Grid con `grid-template-areas` para las secciones y Flexbox para los componentes. Los anchos salen del contenido y de `fr`, no de píxeles |
| 9 | Semántica (`LogoModoOscuro`, `Boton`) | El logo es un `<div>` con un `<p>`, y el componente `Boton` es un `<div>` con un `<p>` dentro | No se pueden enfocar con Tab ni activar con Enter. Un lector de pantalla no los anuncia como enlace o botón | El logo es un `<a href="index.html">`, los botones que navegan son `<a class="boton">` y los que envían son `<button>` |
| 10 | Jerarquía | Todos los títulos son `<p>` con `text-[36px]` | No hay estructura de títulos: un lector de pantalla no puede saltar entre secciones | Un solo `<h1>` por página, `<h2>` por sección y `<h3>` en las cards, sin saltos de nivel |
| 11 | Configurador | 16 frames distintos (8 pasos × desktop/móvil), con las opciones hechas con `<div>` y el total escrito a mano (`119 €`) | No se puede rellenar ni enviar, y el precio no cambia al elegir | Un solo `<form>` con un `<fieldset>` por paso y radios y checkboxes reales. Los pasos se muestran de uno en uno con `:target`, y el total se calcula con contadores CSS (ver el apartado 6) |
| 12 | Responsive | Un componente distinto para escritorio (`home-desktop.jsx`) y otro para móvil (`home-mobile.jsx`), los dos con anchos fijos | Entre 390 y 1440 px no hay diseño: en una tablet se ve uno de los dos, roto | Un solo HTML mobile-first con dos puntos de corte (40em y 64em) y `grid-template-areas` que se reorganizan (ver el apartado 7) |

---

## 4. Sistema de diseño
Los tokens están en `css/tokens.css`. Cada color tiene dos capas:
- **Paleta** (`--paleta-*`): el valor, que corresponde a la variable de Figma.
- **Rol** (`--color-*`): lo que usa el CSS.

Si un color cambia, se toca una sola línea, y el nombre del rol sigue teniendo sentido.

### Color
| Token (rol) | Valor | Variable de Figma | Uso | Contraste |
|---|---|---|---|---|
| `--color-fondo` | `#fdfaf6` | Fondo principal / Crema claro | Fondo de página | — |
| `--color-fondo-alt` | `#f8f4ee` | Fondo secciones / Crema medio | Secciones alternas | — |
| `--color-superficie` | `#ffffff` | Blanco puro | Cards, campos | — |
| `--color-superficie-alt` | `#f0e8d8` | Fondo tarjetas / Crema oscuro | Cards destacadas | — |
| `--color-fondo-oscuro` | `#2d2d2d` | Negro carbón | Sección "Test de estilo", pie | — |
| `--color-texto` | `#2d2d2d` | Texto principal / Negro carbón | Títulos, texto fuerte | 13,2:1 |
| `--color-texto-titulos` | `#3d3d3d` | Texto títulos / Carbón oscuro | Subtítulos | 10,4:1 |
| `--color-texto-cuerpo` | `#5a5a5a` | Texto cuerpo / Carbón medio | Párrafos | 6,6:1 |
| `--color-texto-suave` | `#6e6e6e` | Texto secundario / Gris oscuro | Etiquetas, notas | 4,9:1 |
| `--color-texto-inverso` | `#f8f4ee` | Crema medio | Texto sobre oscuro | 12,6:1 |
| `--color-primario` | `#2d2d2d` | Negro carbón | Botón principal | — |
| `--color-acento` | `#c5a880` | Acento dorado / Oro base | **Solo** fondos, líneas y botón dorado | 2,2:1 (no apto para texto) |
| `--color-acento-texto` | `#86693d` | Dorado oscuro / Logo y acentos | Texto dorado sobre claro | 4,9:1 |
| `--color-acento-texto-inverso` | `#d9c4a2` | Dorado claro / Hover y fondos | Texto dorado sobre oscuro | 8,1:1 |
| `--color-secundario` | `#4a5d4e` | Verde salvia / Base | Detalles, éxito | 6,8:1 |
| `--color-borde` | `#a8a8a8` | Bordes y líneas / Gris medio | Separadores decorativos | — |
| `--color-borde-campo` | `#8a8a8a` | Bordes y líneas / Gris campo _(añadida a Figma en la Fase 4: "Gris medio" solo daba 2,3:1)_ | Borde de inputs | 3,4:1 (mínimo 3:1 para controles) |
| `--color-error` | `#b91c1c` | Error / Rojo alerta | Mensajes y campos con error | 6,2:1 |

**Cómo se ha comprobado el contraste:** con la fórmula de luminancia relativa de las WCAG 2.1, calculada para cada pareja texto/fondo y verificada con el inspector de contraste de Chrome DevTools. Los valores son sobre `#fdfaf6`, salvo el texto inverso (sobre `#2d2d2d`).

### Tipografía
Fuentes: **Playfair Display** (títulos) y **Montserrat** (cuerpo e interfaz), servidas en local desde `/fonts` en `.woff2`.

| Token | rem | px | Uso | Tamaños de Figma que agrupa |
|---|---|---|---|---|
| `--text-xs` | 0.75 | 12 | Eyebrows, etiquetas | 10, 11, 12 |
| `--text-sm` | 0.875 | 14 | Botones, texto secundario | 13, 14 |
| `--text-base` | 1 | 16 | Cuerpo | 15, 16 |
| `--text-lg` | 1.25 | 20 | Subtítulos | 18, 20 |
| `--text-xl` | 1.5 | 24 | h3 | 22, 24 |
| `--text-2xl` | 1.75 | 28 | h2 en móvil, logo | 26, 28 |
| `--text-3xl` | 2.25 | 36 | h1 en móvil, cifras | 32, 36 |
| `--text-4xl` | 3 | 48 | h1 en tablet | 40, 48 |
| `--text-5xl` | 4 | 64 | h1 en escritorio | 52, 64 |

Interlineados: `--leading-tight` 1.1 (titulares), `--leading-snug` 1.25 (h2/h3), `--leading-normal` 1.5 (interfaz), `--leading-relaxed` 1.62 (párrafos). Son los cuatro que más usa el diseño.

### Espaciado
**Base 4 px.** En el diseño, los valores más usados son 8, 12, 16, 20 y 24. Con base 8 se perderían el 12 y el 20, que se usan más de 300 veces dentro de los componentes. Los valores fuera de escala (6, 10, 14, 28…) se redondean al paso más cercano. Se usa `rem` en lugar de `px` para que el espaciado crezca si el usuario aumenta el tamaño de letra del navegador.

| Token | rem | px |
|---|---|---|
| `--space-1` | 0.25 | 4 |
| `--space-2` | 0.5 | 8 |
| `--space-3` | 0.75 | 12 |
| `--space-4` | 1 | 16 |
| `--space-5` | 1.25 | 20 |
| `--space-6` | 1.5 | 24 |
| `--space-7` | 2 | 32 |
| `--space-8` | 3 | 48 |
| `--space-9` | 4 | 64 |
| `--space-10` | 5 | 80 |
| `--space-11` | 6 | 96 |

### Tailwind tematizado
Tailwind se carga por CDN y se configura en `js/tailwind.config.js` (el motivo del cambio desde Bootstrap está en el apartado 2). La configuración **sustituye** el tema por defecto en lugar de ampliarlo:
- Los únicos colores que existen son mis roles: `bg-superficie`, `text-texto`, `border-borde-campo`… No existe `bg-blue-500`.
- El espaciado de Tailwind apunta a mis `--space-*`: `px-4` = `var(--space-4)`.
- Los radios, las sombras de foco y la altura táctil mínima (`min-h-tactil`) también salen de los tokens.

Así es imposible saltarse el sistema de diseño desde una clase de Tailwind.

Tiene el **preflight desactivado** (su reset CSS). Tailwind por CDN inyecta sus estilos al final del `<head>`, después de `styles.css`, y su reset pondría todos los títulos al tamaño del texto normal.

---

## 5. Arquitectura HTML y CSS

### Esquema de zonas
Las tres páginas comparten la misma cabecera (`header` > `nav`) y el mismo pie (`footer`), y tienen un enlace oculto "Saltar al contenido" que aparece al recibir el foco.

```
index.html                     colecciones.html                configurador.html
┌──────────────────────────┐   ┌──────────────────────────┐   ┌────────────────────┬────────┐
│ header > nav             │   │ header > nav             │   │ header > nav                │
├──────────────────────────┤   ├──────────────────────────┤   ├────────────────────┬────────┤
│ main                     │   │ main                     │   │ main.configurador  │        │
│  section.hero      (h1)  │   │  section intro     (h1)  │   │  header      (h1)  │ aside  │
│  section#ventajas  (h2)  │   │   nav índice (5 enlaces) │   │  nav.pasos (ol)    │.pedido │
│   article ×3       (h3)  │   │  section#clasica   (h2)  │   │  form              │ (h2)   │
│  section#colecciones(h2) │   │  section#editorial (h2)  │   │   fieldset ×7      │        │
│  section#test      (h2)  │   │  … ×5 colecciones        │   │   (legend)         │        │
│  section#precios   (h2)  │   │  section#packs     (h2)  │   │                    │        │
│   article ×3       (h3)  │   │   article ×3       (h3)  │   │                    │        │
│  section#testimonios(h2) │   │  section incluido  (h2)  │   │                    │        │
│   figure>blockquote      │   │   aside            (h3)  │   │                    │        │
│  section#preguntas (h2)  │   │  section cierre    (h2)  │   │                    │        │
│   details ×6             │   │                          │   │                    │        │
│  section#contacto  (h2)  │   │                          │   │                    │        │
│   form + aside     (h3)  │   │                          │   │                    │        │
├──────────────────────────┤   ├──────────────────────────┤   ├────────────────────┴────────┤
│ footer                   │   │ footer                   │   │ footer                      │
└──────────────────────────┘   └──────────────────────────┘   └─────────────────────────────┘
```

Criterios que he seguido:
- **`section`** para cada bloque temático con su título, y **`article`** para lo que tiene sentido por sí solo fuera de la página: cada ventaja, cada plan de precio.
- **`figure` + `blockquote` + `figcaption`** para los testimonios: la cita y quién la dice.
- **`details` / `summary`** para las preguntas frecuentes. Se abren y cierran con teclado sin escribir JavaScript.
- **`fieldset` + `legend`** para cada paso del configurador. El lector de pantalla anuncia el paso al entrar en cualquiera de sus campos.
- **`dl`** para las líneas del pedido (concepto → valor).

### Organización de los archivos
- `css/tokens.css`: solo custom properties.
- `css/styles.css`, por bloques numerados: 1. fuentes · 2. base · 3. utilidades de layout · 4. componentes · 5. formularios · 6. Home · 7. escritorio de la Home · 8. Colecciones · 9. Configurador. Cada página lleva su `@media` al final de su bloque, para tener juntas las reglas de un mismo componente.

### Convención de nombres
Uso un BEM sencillo en castellano: bloque (`.plan`), elemento (`.plan__precio`) y modificador (`.plan--destacado`). Los nombres describen qué es la pieza, no cómo se ve: `.boton--primario`, no `.boton-negro`.

### Uso de Tailwind y JavaScript
| Qué | Por qué |
|---|---|
| Utilidades de Tailwind **solo en los campos de formulario** (inputs, select, textarea, casillas) | Es el mismo papel que la práctica reserva a Bootstrap. Las utilidades están tematizadas con mis tokens |
| Interruptores del configurador en CSS propio | Tailwind no tiene un componente de switch. Es una casilla con `appearance: none` y un `::after` |
| `js/menu.js` (unas 30 líneas) | Abre y cierra el menú móvil, actualiza `aria-expanded` y `aria-label`, cierra con Escape y devuelve el foco al botón. Si JavaScript falla, el menú se queda visible (clase `.js` en `<html>`) |

**No uso** Tailwind para el layout ni para los componentes: secciones, cards, navbar, botones y grid son CSS propio en `styles.css`.

---

## 6. Decisiones de layout

| Dónde | Herramienta | Por qué |
|---|---|---|
| Hero (Home) | **Grid** con áreas `intro / moviles / garantias` | Es bidimensional: en escritorio los móviles ocupan dos filas a la derecha mientras el texto y las garantías se apilan a la izquierda |
| Contacto (Home) | **Grid** con áreas `intro / form / directo` | El bloque de contacto directo ocupa toda la altura a la derecha |
| Cada colección (Colecciones) | **Grid** con áreas `titulo / moviles / detalle`, alternando lado con `.coleccion--invertida` | Recrea el zigzag de Figma sin duplicar HTML: solo cambian las áreas |
| Configurador (página entera) | **Grid** con áreas `cabecera / pasos / form / pedido` | El pedido es una columna que ocupa todas las filas. Es el caso más claro de layout en dos dimensiones |
| Secciones del configurador | **Grid** con `grid-auto-flow: column` y 6 filas | Las 9 casillas y los 2 títulos son hermanos en el HTML (hace falta para calcular el precio), pero se ven en dos columnas: "Antes" y "Durante" |
| Tarjeta de pack | **Grid** con áreas | La nota "Cómo funciona" se coloca a la derecha ocupando cuatro filas |
| Galería de colecciones (Home) e índice (Colecciones) | **Grid** `repeat(auto-fit, minmax(min(100%, 9rem), 1fr))` | El número de columnas se adapta solo al ancho, sin media queries. `min(100%, …)` evita el desbordamiento en pantallas muy estrechas |
| Ventajas, precios, testimonios | **Grid** de columnas iguales | Las tarjetas tienen que medir lo mismo y alinearse en filas |
| Cabecera, nav, botones, eyebrow, listas, campos de formulario, pie | **Flexbox** | Son disposiciones en una sola dimensión (una fila o una columna) |
| Abanico de móviles | **Flexbox** + `margin` negativo y `rotate` | Tres elementos en fila que se solapan. Antes eran `position: absolute` con coordenadas fijas |

La regla que he seguido: si el elemento se organiza en filas **y** columnas a la vez, uso Grid. Si solo va en una dirección, Flexbox.

### Configurador: pasos y precio sin JavaScript
La práctica limita el JavaScript al menú móvil, así que el configurador funciona solo con HTML y CSS:

**Un paso cada vez, como en Figma (`:target`).** Cada botón "Continuar" y "Atrás" es un enlace a otro paso (`href="#paso-estetica"`). El CSS oculta todos los pasos menos el que coincide con la URL (`.paso:target`), y si la URL no tiene ancla muestra el primero. Ventajas: el botón "Atrás" del navegador funciona, se puede enlazar a un paso concreto, y los pasos ocultos no reciben el foco del teclado. Los oculto con `visibility: hidden` y no con `display: none`, porque los elementos con `display: none` no suman en los contadores del precio.

**Precio calculado con contadores CSS.** `counter-reset: total` en la página. Cada casilla marcada suma su importe con `counter-increment`, y el pedido, que va después en el HTML, lo muestra con `content: counter(total) " €"`.

| Qué | Regla |
|---|---|
| Pack | `#pack-gala:checked { counter-increment: total 379; }` |
| Extras | `+19 €` cada uno, con cualquier pack |
| Idiomas (solo Promesa) | Los 2 primeros están incluidos. El selector `.check:has(:checked) ~ .check:has(:checked) ~ .check:has(:checked)` encuentra la 3.ª casilla marcada y las siguientes, y cada una suma 19 € |
| Secciones (solo Promesa) | La misma cadena con 6 eslabones: a partir de la 6.ª, +9 € cada una |

La primera versión anidaba `:has()` dentro de otro `:has()` para descontar lo incluido. CSS no lo permite y el total salía mal (137 € en vez de 119 €). Lo cambié por la cadena de hermanos `~`, que además se entiende mejor: "la tercera casilla marcada paga".

Lo he comprobado con 9 combinaciones, por ejemplo Promesa con 3 idiomas y 2 extras = 176 €, y Gala con 2 extras = 417 €.

---

## 7. Decisiones responsive

### Puntos de corte
Hay dos puntos de corte principales (40em y 64em) y uno pequeño solo para la cabecera (80em). Escribo el CSS **mobile-first**: los estilos base son los del móvil, y los `@media (min-width: …)` van añadiendo cosas. Los puntos de corte salen de dónde fallaba el contenido al ensanchar la ventana poco a poco, no de tamaños de dispositivo:

| Punto de corte | Qué fallaba justo antes | Qué cambia |
|---|---|---|
| **40em (640 px)** | Con una sola columna, los textos de las cards de ventajas pasaban de **70 caracteres por línea** (89 a 800 px) y costaba seguirlos. Las dos listas de cada colección se cortaban en líneas de dos palabras | Card de ventaja en dos columnas (cifra · explicación), formulario en 2 columnas, testimonios lado a lado, garantías del hero visibles, tarjeta de pack con "Cómo funciona" al lado |
| **64em (1024 px)** | Por debajo, el menú (5 enlaces + idioma + botón) no cabe en una línea junto al logo, y el hero en dos columnas deja el titular en líneas de 2 palabras | Menú horizontal sin botón ☰, hero en 2 columnas, precios en 3 columnas, zigzag de colecciones, configurador con la columna del pedido a la derecha |
| **80em (1280 px)**, solo cabecera | Al volver a poner el selector ES/EN, entre 1024 y 1280 px la cabecera pasaba a **dos líneas** (92 px en vez de 73 px) por culpa del texto "Próximamente" | Por debajo de 80em, "Próximamente" se oculta a la vista (sigue enlazado al botón para los lectores de pantalla) y los enlaces se juntan un poco. Desde 80em se ve todo |

Al ensanchar encontré también un fallo **justo en 1024 px**: el tercer móvil del abanico del hero, al girarse, sobresalía 5 px y provocaba scroll horizontal. Lo arreglé haciendo fluido el tamaño de los móviles: `--movil-ancho: clamp(7.5rem, 13vw, 11rem)`.

### Qué ve el usuario en móvil (prioridades)
En móvil se llega desde un enlace, con una mano y con poco tiempo (apartado 1). Lo que no ayuda a decidir, baja o se pliega:

| Página / zona | Escritorio | Móvil | Por qué |
|---|---|---|---|
| Hero | `"intro moviles" / "garantias moviles"` | `"intro" / "moviles"`, garantías **ocultas** | Sin scroll se ve el titular, el botón y la invitación. Las garantías vuelven desde 40em (igual que en Figma móvil) |
| Ventajas | Cifra + subtítulo + explicación | Solo la **cifra** ("Al instante", "desde 119 €", "3 días") | La cifra es el mensaje; el párrafo es detalle |
| Precios | Promesa · **Brindis** · Gala | **Brindis primero** (`order: -1`) | Es el recomendado: así se ve sin pasar por los otros dos |
| Contacto | `"intro directo" / "form directo"` | `"intro" / "directo" / "form"` | En el móvil, un toque en WhatsApp es más rápido que escribir en un formulario |
| WhatsApp | En la navegación y el pie | **Botón flotante** abajo a la derecha (56 px), como en Figma móvil | Está en la zona del pulgar |
| Colección (cada una) | `"moviles titulo" / "moviles detalle"` | `"titulo" / "moviles" / "detalle"` | El nombre va antes que la imagen, para saber qué estás mirando |
| Configurador: tarjeta de pack | Lista y "Cómo funciona" visibles | Nombre y precio. **La lista solo se despliega en el pack elegido** (`:has(:checked)`) | Tres tarjetas caben en una pantalla, como en Figma móvil |
| Configurador: pedido | Columna oscura a la derecha | **Barra fija abajo** con el total | El precio se ve siempre mientras se eligen opciones |

### Menú móvil con una mano
- Botón ☰ de 44×44 px y enlaces del menú de 44 px de alto.
- "Crear mi invitación" a todo el ancho, al final del menú.
- Escape cierra el menú, y también se cierra al pulsar un enlace.

### Comprobaciones
- **Sin scroll horizontal** en 360, 390, 640, 800, 1024 y 1440 px, en las tres páginas: medido con `document.documentElement.scrollWidth`.
- **Áreas táctiles de 44×44 px o más**: botones, enlaces del menú y del pie, preguntas, campos y casillas. En las casillas del configurador lo que se pulsa es toda la fila o la tarjeta (`<label>`), que mide al menos 44 px.
- **Móvil real:** probado en un **Xiaomi Redmi Note 13** con Chrome. Además, con el modo responsive de las herramientas del navegador (Inspeccionar) en iPhone, Google Pixel y Samsung Galaxy. En todos: el menú se abre y se cierra con una mano, no hay scroll horizontal, las áreas táctiles son cómodas, el botón de WhatsApp queda al alcance del pulgar y en el configurador la barra del total se queda fija abajo mientras se eligen opciones.

### Figma ↔ navegador
| | Figma | Navegador |
|---|---|---|
| Home · escritorio | ![Figma Home escritorio](docs/captures/figma-home-escritorio.webp) | ![Web Home escritorio](docs/captures/web-home-escritorio.webp) |
| Home · móvil | ![Figma Home móvil](docs/captures/figma-home-movil.webp) | ![Web Home móvil](docs/captures/web-home-movil.webp) |
| Configurador · escritorio | ![Figma Configurador escritorio](docs/captures/figma-configurador-escritorio.webp) | ![Web Configurador escritorio](docs/captures/web-configurador-escritorio.webp) |
| Configurador · móvil | ![Figma Configurador móvil](docs/captures/figma-configurador-movil.webp) | ![Web Configurador móvil](docs/captures/web-configurador-movil.webp) |
| Colecciones · escritorio | ![Figma Colecciones escritorio](docs/captures/figma-colecciones-escritorio.webp) | ![Web Colecciones escritorio](docs/captures/web-colecciones-escritorio.webp) |

**Qué cambia entre Figma y la web en móvil:** la Home móvil de Figma no tenía la galería de colecciones; la he mantenido en 2 columnas porque ver los estilos es lo segundo que busca el usuario. El test de estilo móvil de Figma era solo un botón; aquí las 3 opciones son el propio test.

---

## 8. Estados e interacción

### Estados en Figma
Al empezar la fase, el componente `Botón` de Figma solo tenía variantes de **tipo** (Primario, Secundario, Dorado) y de **icono**, sin estados. La única pista era la variable **"Dorado claro / Hover y fondos"** (`#d9c4a2`), que ahora es el hover del botón dorado. He completado los estados como **variantes de componente**, con las variables, los estilos de texto y las sombras que ya tenía el archivo:

| Componente en Figma | Variantes |
|---|---|
| `Botón` (marco *Components*) | Tipo × Icono × **Estado** = Default, Hover, Focus, Activo, Desactivado → 30 variantes |
| `Enlace navbar` (marco *Components / Estados*) | Default, Hover, Focus, Activo, Desactivado, Página actual |
| `Card colección` | Default, Hover, Focus, Activo, Desactivado ("Próximamente") |
| `Campo` | Default, Hover, Focus, Activo (escribiendo), Desactivado, **Error** |

Cada componente lleva en su descripción de Figma qué cambia en cada estado y qué clase CSS le corresponde, para que el traspaso a código sea directo.

![Estados del botón en Figma](docs/captures/figma-estados-boton.webp)
![Estados del enlace, la card y el campo en Figma](docs/captures/figma-estados-enlace-card-campo.webp)

### Estados programados
Ningún estado depende **solo del color**: siempre cambia también la forma, el borde o la posición.

| Componente | Hover | Focus (`:focus-visible`) | Active | Disabled / Error |
|---|---|---|---|---|
| **Botón** (primario, secundario, dorado) | Sube 2 px, sombra suave, color más claro. La flecha avanza 4 px | Anillo dorado de 2 px con separación de 3 px (claro sobre fondo oscuro) | Se hunde (`scale(0.97)`) y pierde la sombra | `:disabled`: borde discontinuo, texto gris, cursor `not-allowed` |
| **Enlace de la navbar** | Color dorado y subrayado que crece desde la izquierda | Anillo de foco | Vuelve al color del texto | La página actual (`aria-current="page"`) lleva el subrayado fijo |
| **Card enlace** (galería de colecciones, índice, opciones del test) | Sube 4 px, sombra más grande, la imagen hace un zoom del 3 % y el nombre se vuelve dorado | Anillo de foco alrededor de toda la card | `scale(0.98)` | — |
| **Tarjeta de pack / chip** del configurador | Borde dorado claro | El anillo rodea **toda la tarjeta**, no solo la casilla pequeña (`:has(:focus-visible)`) | — | Elegido: borde dorado doble + fondo crema (`:has(:checked)`) |
| **Campo de formulario** | Borde más oscuro | Borde dorado + anillo (Tailwind `focus:`) | — | **Error** (`:user-invalid`): borde rojo **más grueso**, etiqueta en rojo, mensaje con **icono "!"** y texto que explica cómo arreglarlo |
| **Selector de idioma** | — | Anillo de foco en ES | — | **EN `:disabled`**: borde discontinuo + cursor + "Próximamente" |
| **Pregunta frecuente** | Borde dorado | Anillo de foco | — | Abierta: el **+** gira 45° y se convierte en **×** |

Las **cards que no son enlace** (ventajas, planes, testimonios) no reaccionan al ratón a propósito: si se movieran, parecería que se pueden pulsar.

**`:user-invalid` en lugar de `:invalid`.** Con `:invalid`, el formulario aparecería lleno de errores nada más cargar la página, antes de que el usuario haya escrito nada. `:user-invalid` espera a que el usuario toque el campo o intente enviar. Además he quitado `novalidate` de los formularios: así el navegador bloquea el envío y lleva el foco al primer campo con error.

### Movimiento
Cada animación tiene una función. Si la única razón era que "queda bien", la he quitado.

| Animación | Duración | Curva | Función |
|---|---|---|---|
| Cambios de estado (color, borde, sombra) | 150 ms (`--duracion-rapida`) | `--curva-salida` `cubic-bezier(0.2, 0.7, 0.3, 1)`: arranca rápido y frena | Confirmar al instante que el elemento ha reaccionado, sin hacer esperar |
| Elevación de botones y cards | 150–250 ms | `--curva-salida` | Decir "esto se puede pulsar" antes de hacer clic |
| Entrada escalonada de las cards (`@keyframes aparecer`) | 400 ms (`--duracion-lenta`) + 80 ms entre cada card (`--escalon`) | `--curva-salida` | Guiar la vista en orden (01 → 02 → 03) y mostrar que forman un grupo. Donde el navegador lo soporta (`animation-timeline: view()`), se dispara **al llegar a la sección haciendo scroll** y no al cargar, cuando aún no se ve |
| Apertura del menú móvil (`@keyframes desplegar`) | 250 ms (`--duracion-media`) | `--curva-salida` | El menú baja desde la cabecera: indica de dónde sale |
| ☰ → × en el botón del menú | 250 ms | `--curva-salida` | El mismo botón que abre es el que cierra |
| + → × en las preguntas | 250 ms | `--curva-salida` | Indicar que la pregunta está abierta y cómo cerrarla |
| Mensaje de error | 150 ms | `--curva-salida` | Que el error aparezca sin "saltar" de golpe |

En las animaciones de entrada animo la propiedad `translate` y no `transform`. En la primera versión, al terminar la animación, el plan destacado perdía su elevación (`transform: translateY(-1rem)`), porque los dos usaban `transform`.

**No implementada a propósito:** la animación de Figma que va cambiando los 3 móviles del hero cada pocos segundos (Estado 1 → 2 → 3). Un movimiento automático e infinito necesita un botón para pausarlo (criterio WCAG 2.2.2), y eso requiere JavaScript, que la práctica limita al menú.

### `prefers-reduced-motion`
Si el usuario ha activado "reducir movimiento" en su sistema:
- Las animaciones duran 0,01 ms.
- Las cards aparecen directamente, sin entrada.
- Se quitan todos los desplazamientos (elevaciones, zoom, flecha).
- **Se mantienen los cambios de color.** No mueven nada y siguen indicando el estado.

Para probarlo:
- **Windows:** Configuración → Accesibilidad → Efectos visuales → Efectos de animación (desactivado).
- **Chrome DevTools:** Ctrl+Shift+P → "Emulate CSS prefers-reduced-motion".

---

## 9. Accesibilidad

### Teclado
He recorrido las tres páginas **solo con el teclado**:
- **Orden lógico:** saltar al contenido → logo → menú → contenido → pie.
- **Siempre se ve el foco:** regla global `:focus-visible` con un anillo de 2 px. Usa el dorado oscuro sobre fondo claro y el dorado claro sobre fondo oscuro, para que contraste en los dos.
- **"Saltar al contenido":** es el primer elemento de cada página. Está oculto y aparece al recibir el foco.
- **Menú móvil:** se abre con Enter o Espacio y se cierra con Escape, que además devuelve el foco al botón. `aria-expanded` cambia de `false` a `true`.
- **Configurador:** el Tab solo pasa por el paso visible, porque los pasos ocultos tienen `visibility: hidden`. Las tarjetas de pack se eligen con las flechas, como cualquier grupo de radios.
- **Preguntas frecuentes:** son `<details>` y se abren con Enter sin JavaScript.

Todos los elementos interactivos son **elementos interactivos de HTML** (`<a>`, `<button>`, `<input>`, `<summary>`). En el MCP eran `<div>`, que no reciben el foco.

### Formularios
- Cada campo tiene su `<label for="…">`. Los obligatorios llevan `required` y un `*`; los opcionales, "(opcional)".
- Los errores se muestran **con texto + icono + borde más grueso + etiqueta en rojo**, no solo con color. El texto dice cómo arreglarlo ("tiene que llevar @ y un dominio, como nombre@correo.com"), no solo "campo no válido".
- Sobre el fondo oscuro del contacto, el mensaje va dentro de una etiqueta clara, porque el rojo sobre negro no se leía.
- Al intentar enviar, el navegador lleva el foco al primer campo con error y lo anuncia con su mensaje nativo.
- Los campos tienen 16 px de letra, para que iOS no haga zoom al tocarlos, y 44 px de alto.

### Textos alternativos
- **Capturas de invitaciones dentro de los móviles:** describen colección y paleta ("Invitación de la colección Nocturna, paleta Borgoña").
- **Imágenes de la galería de colecciones:** `alt=""`. El nombre de la colección ya es el texto del enlace; repetirlo en el `alt` haría que el lector lo dijera dos veces.
- **Icono de WhatsApp (SVG):** `aria-hidden="true"`, y el enlace lleva `aria-label="Escribidnos por WhatsApp"`.
- **Flechas "→" de los botones:** `aria-hidden="true"`, para que no se lea "flecha a la derecha".

### Contraste
Todas las parejas texto/fondo pasan **WCAG AA** (4,5:1 en texto normal). Los valores están en la tabla de color del apartado 4, y para conseguirlo creé tokens separados para el dorado de texto y el de fondo. Los bordes de los campos tienen 3,4:1 (el mínimo para controles es 3:1).

### Otros
- `lang="es"` en cada página, y `lang="en"` en el botón EN.
- `aria-current="page"` en el enlace de la página actual.
- EN desactivado con `aria-describedby="idioma-pronto"`: el lector dice "EN, desactivado, Próximamente".

---

## 10. Cambios respecto a Figma
- Escala tipográfica reducida de 20 a 9 tamaños, y mínimo de 12 px.
- Nuevo color para el borde de los campos ("Gris campo"), porque el gris de Figma no llegaba al contraste mínimo de los controles. Lo he añadido también como variable en Figma, para que diseño y código coincidan.
- Texto dorado oscurecido donde el contraste no llegaba.
- **Pestañas de colecciones de la Home → galería de 5 tarjetas.** Las pestañas necesitaban JavaScript y escondían 4 de las 5 colecciones. La galería las muestra todas y enlaza a su sección en Colecciones.
- **Test de estilo:** de 3 preguntas a una, con enlaces directos a la colección recomendada. Funciona sin JavaScript.
- **Configurador:** 7 pasos en vez de 8. El paso "Resumen" de Figma ya está siempre a la vista en la columna "Vuestro pedido" (o en la barra inferior, en móvil). Los pasos se recorren uno a uno como en Figma, con "Continuar" y "Atrás".
- **Total del pedido calculado:** en Figma el total estaba escrito (`119 €`). Aquí suma los extras, los idiomas y las secciones de más.
- **Animación automática de los móviles del hero (Estado 1 → 2 → 3) no implementada:** necesitaría un botón de pausa (WCAG 2.2.2), y eso requiere JavaScript.
- **Selector ES/EN: EN desactivado y marcado como "Próximamente".** La web todavía no tiene versión en inglés. En lugar de quitar el selector de Figma o dejar un botón que no hace nada, EN es un `<button disabled>` real, con borde discontinuo, cursor "no permitido" y el texto "Próximamente" asociado con `aria-describedby`, para que el lector de pantalla también lo anuncie.
- **Botones "Ver demo en vivo" eliminados.** Todavía no existen las demos, y un enlace a `#` confunde al usuario.
- **Placeholders con datos de ejemplo eliminados** en el configurador ("Lucía y Martín"). Parecían campos ya rellenados.

---

## 11. Autocrítica
Tres mejoras concretas:
- **El total del configurador no lo leen los lectores de pantalla.** Es contenido generado por CSS (`content: counter(total)`), y el árbol de accesibilidad de Chrome no lo expone. He añadido un texto oculto que explica cómo se calcula, pero lo correcto sería un `<output>` con `aria-live` actualizado con JavaScript, y la práctica limita el JavaScript al menú.
- **La escala de radios no coincide entre Figma y el código.** En Figma, `radio/md` = 8 px, `radio/lg` = 12 px y `radio/xl` = 16 px. En el código, `--radio-md` = 16 px y `--radio-lg` = 20 px, porque los nombré a partir de los valores más usados en el export del MCP. Los nombres no coinciden, y algunos valores tampoco: la card de colección tiene 20 px de radio en el código y 16 px en Figma. Quien pase de uno a otro se confundiría. Lo arreglaría renombrando los tokens del código igual que en Figma. Lo mismo pasa con la variable "Placeholders / Gris claro" (`#c4c4c4`, 1,7:1), que en el código sustituí por el gris de texto secundario pero que en Figma sigue igual.
- **Tailwind por CDN:** Tailwind avisa de que su CDN es para desarrollo, no para producción, porque genera el CSS en el navegador de cada visitante. En un proyecto real lo compilaría una vez y serviría un `.css` estático, o lo quitaría del todo, ya que solo estila los campos del formulario.

---

## 12. Uso de herramientas de IA
El proceso completo está en el apartado 2. Aquí resumo qué herramienta usé para qué:

| Herramienta | Para qué la usé | Dónde se ve |
|---|---|---|
| **Claude + Figma MCP** | Generar la primera versión del código a partir de los frames de Figma | `/mcp-export` (sin tocar) |
| **Gemini** | Convertir los `.jsx` de React a páginas HTML | `docs/referencia-ia/` (solo como referencia) |
| **Claude** | Extraer los valores reales del Figma (tamaños, espaciados, colores), comprobar el contraste, reescribir las páginas en HTML semántico + CSS con tokens, hacer el cambio de Bootstrap a Tailwind y redactar esta memoria conmigo | Todo el código final y este README |
| **Claude + Figma MCP** (escritura) | Crear en mi Figma las variantes de estado (Botón, Enlace navbar, Card colección, Campo) y la variable "Gris campo", con mis variables y estilos | Marcos *Components* y *Components / Estados* de Figma |

He revisado todo el código generado para poder explicarlo y modificarlo: cada token, cada `grid-template-areas` y cada media query.
