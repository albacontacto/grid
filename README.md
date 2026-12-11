# Preview de Instagram para tu Notion

Con esto ves tu feed de Instagram dentro de Notion: tu foto, tu bio, tus destacadas y la cuadrícula con tus borradores, programados y subidos. Si arrastras una publicación en **Planificar**, cambia su fecha en tu tabla CONTENIDO. Al abrir una publicación ves su caption y puedes copiarlo.

## Cómo ponerlo en marcha

Los pasos, uno a uno y con todo explicado, están en la **guía que viene con tu plantilla de Notion** (en el Hub de @creadora y también en el PDF que te llegó con la compra). Sigue esa guía: este README es solo la ficha técnica.

En resumen:

1. Crea una conexión de Notion y dale acceso a tu página.
2. Pulsa el botón de abajo para crear tu copia en Netlify.

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/byalbaugc/grid)

3. Pega la dirección resultante como embed en tu Notion y rellena PERFIL GRID.

## Qué lee de tu Notion

| Base | Columnas que usa |
|---|---|
| CONTENIDO | `Título`, `Estado`, `Fecha de publicación`, `Formato`, `Plataforma`, `Portada` y, opcional, `Captions` |
| PERFIL GRID | `Nombre`, `Tipo`, `Nombre visible`, `Bio`, `Enlace`, `Imagen`, `Orden` |

Encuentra las bases por su nombre. Si se llaman distinto, o tienes varias con el mismo nombre, pon en Netlify (Project configuration → Environment variables) estas variables opcionales:

| Variable | Para qué |
|---|---|
| `NOTION_DB_ID` | id de la base de contenido (si hay varias con el mismo nombre) |
| `NOTION_PROFILE_DB_ID` | id de PERFIL GRID, o `off` para ocultar la cabecera |
| `DB_TITLE`, `PROFILE_DB_TITLE` | nombre de tus bases si no se llaman así |
| `P_TITLE`, `P_DATE`, `P_STATUS`, `P_FORMAT`, `P_PLATFORM`, `P_COVER`, `P_CAPTIONS` | nombre de tus columnas si las has renombrado |
| `TZ_NAME` | zona horaria (por defecto `Europe/Madrid`) |

Tu token y tus datos se quedan en **tu** cuenta de Netlify y de Notion. Licencia: uso personal (ver `LICENSE`).
