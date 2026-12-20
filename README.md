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
| 11 | Configurador | 16 frames distintos (8 pasos × desktop/móvil), con las opciones hechas con `<div>` | Para hacerlo funcionar haría falta JavaScript y 8 páginas, y las opciones no son campos de formulario | Un solo `<form>` con un `<fieldset>` y un `<legend>` por paso, radios y checkboxes reales, y el precio del pedido actualizado con `:has()` sin JavaScript |
| 12 | Responsive | Un componente distinto para desktop y otro para móvil | No hay adaptación entre medias: dos diseños fijos | _(Fase 3)_ |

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
| `--color-borde-campo` | `#8a8a8a` | _(nuevo)_ | Borde de inputs | 3,4:1 (mínimo 3:1 para controles) |
| `--color-error` | `#9b2c2c` | _(nuevo, no existía en Figma)_ | Mensajes y campos con error | 7,2:1 |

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
| Tarjeta de pack | **Grid** con áreas | La nota "Cómo funciona" se coloca a la derecha ocupando cuatro filas |
| Galería de colecciones (Home) e índice (Colecciones) | **Grid** `repeat(auto-fit, minmax(min(100%, 9rem), 1fr))` | El número de columnas se adapta solo al ancho, sin media queries. `min(100%, …)` evita el desbordamiento en pantallas muy estrechas |
| Ventajas, precios, testimonios | **Grid** de columnas iguales | Las tarjetas tienen que medir lo mismo y alinearse en filas |
| Cabecera, nav, botones, eyebrow, listas, campos de formulario, pie | **Flexbox** | Son disposiciones en una sola dimensión (una fila o una columna) |
| Abanico de móviles | **Flexbox** + `margin` negativo y `rotate` | Tres elementos en fila que se solapan. Antes eran `position: absolute` con coordenadas fijas |

La regla que he seguido: si el elemento se organiza en filas **y** columnas a la vez, uso Grid. Si solo va en una dirección, Flexbox.

---

## 7. Decisiones responsive
_(Fase 3)_

---

## 8. Estados e interacción
_(Fase 4)_

---

## 9. Accesibilidad
_(Fase 4)_

---

## 10. Cambios respecto a Figma
- Escala tipográfica reducida de 20 a 9 tamaños, y mínimo de 12 px.
- Nuevo color de error y nuevo borde de campos, por accesibilidad.
- Texto dorado oscurecido donde el contraste no llegaba.
- **Pestañas de colecciones de la Home → galería de 5 tarjetas.** Las pestañas necesitaban JavaScript y escondían 4 de las 5 colecciones. La galería las muestra todas y enlaza a su sección en Colecciones.
- **Test de estilo:** de 3 preguntas a una, con enlaces directos a la colección recomendada. Funciona sin JavaScript.
- **Configurador:** de 8 pantallas a un solo formulario con 7 bloques y una navegación por pasos que los enlaza. El resumen del pedido acompaña siempre a la derecha.
- **Selector ES/EN eliminado.** La web no tiene versión en inglés, así que el botón no haría nada.
- **Botones "Ver demo en vivo" eliminados.** Todavía no existen las demos, y un enlace a `#` confunde al usuario.
- **Placeholders con datos de ejemplo eliminados** en el configurador ("Lucía y Martín"). Parecían campos ya rellenados.

---

## 11. Autocrítica
_(Al final.)_ Una de las mejoras ya identificadas: Tailwind avisa de que su CDN es para desarrollo, no para producción, porque genera el CSS en el navegador de cada visitante. En un proyecto real lo compilaría una vez y serviría un `.css` estático, o lo quitaría del todo, ya que solo estila los campos del formulario.

---

## 12. Uso de herramientas de IA
El proceso completo está en el apartado 2. Aquí resumo qué herramienta usé para qué:

| Herramienta | Para qué la usé | Dónde se ve |
|---|---|---|
| **Claude + Figma MCP** | Generar la primera versión del código a partir de los frames de Figma | `/mcp-export` (sin tocar) |
| **Gemini** | Convertir los `.jsx` de React a páginas HTML | `docs/referencia-ia/` (solo como referencia) |
| **Claude** | Extraer los valores reales del Figma (tamaños, espaciados, colores), comprobar el contraste, reescribir las páginas en HTML semántico + CSS con tokens, hacer el cambio de Bootstrap a Tailwind y redactar esta memoria conmigo | Todo el código final y este README |

He revisado todo el código generado para poder explicarlo y modificarlo: cada token, cada `grid-template-areas` y cada media query.
