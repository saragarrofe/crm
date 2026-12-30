# CRM — Design System

Design system **light-first** para un CRM de pymes (captación de leads, pipeline de
ventas y soporte). Estética: _Forest Emerald_ calmado, espaciado ejecutivo aireado y
precisión suave (hairlines de 1px en vez de sombras pesadas).

Los tokens viven en `app/globals.css`. **Nunca escribas colores, radios o fuentes a
mano (hex, `emerald-800`, `rounded-[12px]`, `text-[15px]`): usa siempre los tokens /
utilidades de abajo.** Si falta un token, añádelo primero en `globals.css`.

---

## 1. Color — usa tokens, nunca hex

Paleta: primario **Forest Emerald** (`#004534`), acento **Amber** (`#904D00`) reservado
para seguimientos pendientes / leads calientes, y superficies neutras tintadas en verde.

| Uso                                         | Utilidad Tailwind                                                         | Token     |
| ------------------------------------------- | ------------------------------------------------------------------------- | --------- |
| Fondo de página                             | `bg-background`                                                           | `#F8FAF8` |
| Texto principal                             | `text-foreground`                                                         | `#191C1B` |
| Tarjetas / superficies elevadas             | `bg-card`                                                                 | `#FFFFFF` |
| **Acción primaria / nav activa**            | `bg-primary text-primary-foreground`                                      | `#004534` |
| Contenedor primario (realce suave)          | `bg-primary-container`                                                    | `#1B5E4A` |
| Botón secundario (neutro)                   | `bg-secondary text-secondary-foreground`                                  | `#ECEEEC` |
| Superficie sutil / hover                    | `bg-muted` / `bg-accent`                                                  | `#F2F4F2` |
| Texto secundario                            | `text-muted-foreground`                                                   | `#404944` |
| **Pendiente / seguimiento / lead caliente** | `bg-warning-container text-warning-container-foreground` o `text-warning` | Amber     |
| Éxito (pipeline ganado, ticket resuelto)    | `bg-success-container text-success-container-foreground`                  | Verde     |
| Error / destructivo                         | `bg-destructive` / `text-destructive`                                     | `#BA1A1A` |
| Bordes hairline                             | `border-border`                                                           | `#BFC9C3` |
| Anillo de foco                              | `ring-ring`                                                               | `#004534` |

**Reglas de color**

- El **primario** solo para acciones primarias y estado activo de navegación. Un primario por pantalla.
- El **Amber (`warning`)** es exclusivamente para atención/pendiente; **nunca decorativo**.
- Los **semánticos** (`success`/`warning`/`destructive`) solo comunican estado, nunca estética.
- Dark mode ya está mapeado en `.dark`: usa los mismos nombres de token, no colores condicionales.

## 2. Tipografía — tres roles

Cargadas vía `next/font/google` en `app/layout.tsx` y expuestas como utilidades:

| Rol               | Fuente        | Utilidad                  | Para                                                         |
| ----------------- | ------------- | ------------------------- | ------------------------------------------------------------ |
| Heading / display | **Manrope**   | `font-heading`            | `h1`–`h4`, KPIs, títulos de sección (automático en headings) |
| Body              | **Work Sans** | `font-sans` (por defecto) | celdas de tabla, labels, texto                               |
| Mono              | **Fira Code** | `font-mono`               | IDs de contacto, importes, timestamps — con `tabular-nums`   |

- Los `<h1>`–`<h4>` ya usan Manrope por el reset en `globals.css`; no hace falta añadir `font-heading` a mano.
- Números y fechas: formato locale `es` + `tabular-nums` (`1.248`, `€ 42.850`, `Hace 2 h`, `25 dic`).

## 3. Espaciado & layout

- Base de **8px** (medio paso de 4px para badges/iconos). Usa la escala de Tailwind (`gap-2`=8px, `gap-4`=16px, `gap-6`=24px, `p-8`=32px).
- Contenedor **máx. 1280px** centrado: `mx-auto max-w-[1280px]`, márgenes de página `px-8` (32px).
- Grid desktop de 12 columnas, gutters de 24px (`gap-6`). En `<1024px` los KPIs colapsan a 2/1 columnas y la tabla hace scroll horizontal.
- Ritmo entre secciones: 40px (`space-y-10` / `py-10`).

## 4. Formas (radios)

Soft Precision. Radios ya mapeados en `globals.css`:

| Elemento                   | Utilidad       | Valor  |
| -------------------------- | -------------- | ------ |
| Botones, inputs, search    | `rounded-md`   | 8px    |
| Cards y tablas             | `rounded-lg`   | 12px   |
| Chips de estado y avatares | `rounded-full` | 9999px |

## 5. Elevación

Jerarquía por **capas tonales + hairlines**, no sombras. De `bg-background` (ground) a
`bg-card` (elevado), enmarcado con `border border-border` de 1px. Hover sube el tono a
`bg-muted`. Evita `shadow-*` salvo menús/popover flotantes.

## 6. Motion

Sobrio y con propósito. Transiciones de estado 120ms `ease-out`; entrada de drawers/paneles
220ms `cubic-bezier(0.2,0,0,1)`; salida 150ms. Sin loops decorativos ni animaciones que muevan el layout.
Ejemplo: `transition-colors duration-[120ms] ease-out`.

## 7. Voz y contenido

- Tono directo, útil y calmado, en **inglés** (registro neutro profesional, sin buzzwords).
- **Sentence case** en todo: títulos, nav, cabeceras de tabla y botones ("New contact", "Dashboard", "Last activity").
- Terminología consistente: _Contacts_, _Opportunities_, _Tickets_, _Follow-up_.
- Labels de acción = verbo + resultado ("Add contact", "Export list", "Log call").

## 8. Componentes

- Primitivos shadcn en `components/ui/` (kebab-case): heredan los tokens automáticamente. No los estilices con colores fijos.
- El `Button` por defecto (`variant="default"`) ya es Forest Emerald; usa `variant="secondary"` para acciones neutras y `variant="ghost"` dentro de tablas/toolbars.
- Componentes de feature en PascalCase dentro de `app/**/components/`.
