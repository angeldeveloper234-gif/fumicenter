# Fumicenter — Centro Especializado en Control de Plagas

Sitio en Next.js (App Router) para **Fumicenter**, empresa de control de plagas
y desinfecciones en Cuernavaca y todo el estado de Morelos.

Es un clon de `fumcon-mejorado` con la identidad, el contenido, la cobertura y
el SEO adaptados a Fumicenter.

## De dónde salió el contenido

El sitio anterior, `fumicenter.mex.tl`, **sigue en línea pero no se ve**: solo
responde por HTTP (sin HTTPS) y la portada tiene un `<meta http-equiv="refresh">`
que salta a los 3 segundos a otra página. Al abrirlo en un navegador moderno
parece muerto. Está hecho sobre la plataforma `pagina.mx`.

Todo el material recuperado está en [`_archivo-original/`](_archivo-original):

| Carpeta | Qué contiene |
| --- | --- |
| `_archivo-original/html/` | Las 16 páginas del sitio anterior, descargadas íntegras |
| `_archivo-original/img/` | 98 imágenes: logo, fotos de trabajo, avales y fichas de plagas |

De ahí salen el logo, las tres fotos reales de servicio, los avales oficiales,
la misión/visión/valores/filosofía, las tres garantías, las certificaciones y
toda la información entomológica de las páginas de servicio.

Para ver el sitio original tal como estaba:

```bash
npx --yes http-server "_archivo-original/html" -p 8900 -o
```

## Desarrollo

```bash
npm install
npm run dev
```

El sitio queda en [http://localhost:3006](http://localhost:3006). Cada proyecto
de la carpeta usa un puerto distinto (Fumcon 3001, Biocop 3002, 3M 3003,
Faunex 3004, Hernández 3005), así que pueden correr a la vez.

## Estructura clave

| Archivo | Qué controla |
| --- | --- |
| `src/lib/site.ts` | Identidad, contacto, licencia, certificaciones y SEO base |
| `src/lib/translations.ts` | Copy de la home (`FUMICENTER_HOME`) |
| `src/lib/services.ts` | Las 8 plagas y sus páginas de servicio |
| `src/lib/locations.ts` | Los 8 municipios de cobertura y su contenido local |
| `src/lib/blog.ts` | Guías del blog |
| `src/app/globals.css` | Tokens de diseño y paleta de marca |

## Paleta

Dos colores de marca, tomados del logo original
(`_archivo-original/img/Dibujo.jpg`). Los tokens viven en `src/app/globals.css`
bajo el prefijo `--fc-*`; los componentes **no llevan hex sueltos**, siempre
`var(--fc-…)`.

| Token | Valor | Uso |
| --- | --- | --- |
| `--fc-navy` | `#011870` | Marca: barra superior, títulos, chips de icono |
| `--fc-navy-deep` | `#061240` | Fondos oscuros: hero, footer, promoción, contacto |
| `--fc-navy-ink` | `#030A2E` | Extremo oscuro para gradientes |
| `--fc-lime` | `#83BD1B` | Acción: botones y acentos |
| `--fc-lime-bright` | `#97D42A` | Hover de los botones |
| `--fc-lime-soft` | `#B7E356` | Texto de acento **sobre fondo oscuro** |
| `--fc-lime-ink` | `#4C7210` | Texto de acento **sobre fondo claro** (AA 5.6:1) |
| `--fc-ink` / `--fc-text` / `--fc-text-soft` | — | Texto principal, cuerpo y secundario |
| `--fc-surface` / `--fc-border` | — | Superficie clara y bordes |

### La regla que mantiene la paleta coherente

- **El marino es estructura; el lima es acción.** El lima nunca ocupa una
  superficie grande: se reserva para botones, íconos activos y marcadores. Los
  bloques destacados (promoción, contacto, bandas CTA) van en marino con el
  botón en lima, no al revés.
- **El acento textual depende del fondo:** `--fc-lime-soft` sobre oscuro,
  `--fc-lime-ink` sobre claro. El lima pleno como texto solo se usa sobre
  marino.
- **No hay tercer color.** El sitio es bicolor, igual que el logo.
- Los neutros son azulados en vez de grises puros, para que asienten sobre el
  marino.

La escala tipográfica está consolidada en dos niveles fluidos: `clamp(2.25rem,
4.6vw, 3.75rem)` para el H1 de página y `clamp(1.75rem, 3.5vw, 2.75rem)` para
los H2 de sección.

## Idioma

El sitio se publica **solo en español**. No hay selector de idioma ni contexto
i18n: el copy de la home vive en `FUMICENTER_HOME` (`src/lib/translations.ts`) y
las secciones lo leen directamente.

## Datos de contacto (del sitio original)

- **Teléfono / WhatsApp:** 777 190 7556 — línea directa las 24 hrs
- **Correo:** fumi-center@hotmail.com
- **Facebook:** [FUMICENTER](https://www.facebook.com/FUMICENTER-286845918027068/)
- **Licencia Federal Sanitaria:** 1008000534
- **Certificaciones:** IQS (International Certification of Quality Systems, S.C.)
  y FARAM (Evaluación Ambiental, S.A. de C.V.)

## Pendientes de confirmar con el cliente

Marcados con `TODO` en `src/lib/site.ts`:

- **Domicilio de la base operativa.** El sitio original nunca publicó calle ni
  número, solo cobertura en Cuernavaca. Mientras tanto, el sitio muestra
  "Cuernavaca, Morelos y municipios cercanos" y el dato se omite en los datos
  estructurados en lugar de inventarse.
- **Dominio definitivo.** Se asume `fumicenter.com.mx`; ajustar `SITE_URL`.
- **Correo profesional.** El del sitio anterior es un Hotmail.
- **Reseñas.** No hay reseñas verificables publicadas, así que no se emite
  `aggregateRating` en los datos estructurados y la prueba social se sostiene
  en las tres garantías por escrito que la empresa ya ofrecía.
- **Municipios de cobertura.** Los ocho actuales son una propuesta razonable
  para una empresa con base en Cuernavaca; conviene confirmar el alcance real.

## Variables de entorno

```env
SITE_URL=https://fumicenter.com.mx
NEXT_PUBLIC_WEB3FORMS_KEY=
NEXT_PUBLIC_WEB3FORMS_KEY_FRANCHISE=
```
