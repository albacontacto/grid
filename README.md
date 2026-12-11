# Grid de Instagram para Notion

Muestra dentro de tu página de Notion la preview de tu feed de Instagram, con
tu bio, tus destacadas y los borradores y programados de tu tabla CONTENIDO.
Si arrastras una publicación en el modo **Planificar**, cambia sus fechas en Notion
y tu calendario se actualiza solo.

> Este widget forma parte de la plantilla **@creadora**. La guía completa, con
> capturas, está en el Hub, en la página "EMPIEZA AQUÍ".

## Instalar (sin Terminal, unos 10 minutos)

1. En Notion crea una **conexión** (token) y añádela a tu página `@creadora`
   (••• → Conexiones). Permisos: *Leer contenido* y *Actualizar contenido*.
2. Pulsa el botón y sigue los pasos de Netlify. Te pedirá el token y una clave que te inventas tú:

   [![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/byalbaugc/grid)

3. Cuando termine, copia la dirección de tu proyecto y añádele `?k=` y tu clave.
   En tu Hub escribe `/embed` y pega esa dirección completa.
4. Rellena la base **PERFIL GRID** con tu bio y tus destacadas.

## Qué lee de tu Notion

| Base | Columnas que usa |
|---|---|
| CONTENIDO | `Título`, `Estado`, `Fecha de publicación`, `Formato`, `Plataforma`, `Portada` y, opcional, `Captions` (el copy, que sale al abrir cada publicación) |
| PERFIL GRID | `Nombre`, `Tipo`, `Nombre visible`, `Bio`, `Enlace`, `Imagen`, `Orden` |

Solo se muestran las filas con `Plataforma` = Instagram y estado Borradores,
Programado o Subido. Encuentra las bases por su nombre. Si se llaman distinto, o
tienes varias con el mismo nombre, pon en Netlify (Project configuration →
Environment variables) las variables opcionales:

| Variable | Para qué |
|---|---|
| `NOTION_DB_ID` | id de la base de contenido (si hay varias con el mismo nombre) |
| `NOTION_PROFILE_DB_ID` | id de PERFIL GRID, o `off` para ocultar la cabecera |
| `DB_TITLE`, `PROFILE_DB_TITLE` | nombre de tus bases si no se llaman así |
| `P_TITLE`, `P_DATE`, `P_STATUS`, `P_FORMAT`, `P_PLATFORM`, `P_COVER`, `P_CAPTIONS` | nombre de tus columnas si las has renombrado |
| `TZ_NAME` | zona horaria (por defecto `Europe/Madrid`) |

## Privacidad

Tu token y tus datos se quedan en **tu** cuenta de Netlify y de Notion. Nadie más
(ni la autora de la plantilla) puede verlos. La clave `?k=` va en la dirección del
embed: no compartas esa dirección ni dejes tu página pública. Si se filtra,
cambia `GRID_KEY` en Netlify, vuelve a desplegar y actualiza el embed.

Licencia: uso personal (ver `LICENSE`).
