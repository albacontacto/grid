# Preview de Instagram para tu Notion

Guía paso a paso, sin saltarse nada.

Con esto verás tu feed de Instagram dentro de Notion: tu foto, tu bio, tus destacadas y la cuadrícula con tus borradores, programados y subidos. Si arrastras una publicación en **Planificar**, cambia su fecha en tu tabla CONTENIDO. Al abrir una publicación ves su imagen y su copy (columna `Captions`) con un botón para copiarlo.

**Cuánto tarda:** unos 15 minutos la primera vez. No hace falta saber programar ni usar la Terminal. Se hace una sola vez.

**Qué necesitas antes de empezar**
- Un ordenador (mejor que el móvil) con Chrome, Safari o similar.
- Tu plantilla **@creadora ya duplicada** en tu Notion.
- Una cuenta de **GitHub** y otra de **Netlify**. Si no las tienes, no pasa nada: las creas durante el proceso (ver Parte C).
- Un bloc de notas abierto (Notas del Mac, Bloc de notas...) para guardar dos cosas que vas a necesitar luego: un **token** y una **clave**.

Hay 5 partes. Haz una, termínala y pasa a la siguiente.

---

## Parte A · Crea tu "llave" de Notion (el token)

El widget necesita permiso para leer tu tabla. Ese permiso se llama **token**. Funciona como una contraseña: es solo tuyo y no se lo enseñas a nadie.

1. Abre una pestaña nueva y escribe en la barra de arriba: `notion.so/profile/integrations`. Pulsa Enter. (Si Notion te pide iniciar sesión, hazlo con tu cuenta.)
   - Si esa dirección no te funciona, ve a Notion → tu nombre arriba a la izquierda → **Ajustes** → **Conexiones** → **Desarrolla o gestiona integraciones**.
2. Pulsa el botón **Nueva conexión**.
3. Rellena lo que te pide:
   - **Nombre:** escribe `Mi grid`.
   - **Espacio de trabajo:** elige el tuyo (donde tienes @creadora).
   - **Tipo de conexión:** elige **Token de la API** (si te da a elegir caducidad, elige **Sin caducidad**).
4. Si te enseña una lista de permisos, comprueba que están marcados **Leer contenido** y **Actualizar contenido**. Los demás no hacen falta.
5. Pulsa **Guardar** o **Crear**.
6. Te sale una casilla con el token (son muchas letras y números, suele empezar por `ntn_` o `secret_`). Pulsa **Mostrar** y luego **Copiar**.
7. Pégalo en tu bloc de notas y escribe al lado: `TOKEN`. Lo usarás en la Parte C.

✅ Ya tienes tu token guardado.

---

## Parte B · Deja que esa "llave" abra tu página

Ahora le dices a Notion qué páginas puede leer esa conexión.

1. Abre tu página **@creadora** (la grande que tiene todo el Hub).
2. Arriba a la derecha, pulsa los **tres puntitos `•••`**.
3. Busca **Conexiones** (o **Añadir conexiones**) y pulsa.
4. En el buscador escribe `Mi grid` y pulsa sobre ella cuando aparezca.
5. Si te pregunta si quieres dar acceso, confirma con **Confirmar** o **Permitir**.

✅ Listo. Como CONTENIDO y PERFIL GRID están dentro de @creadora, el widget podrá leerlas. No hace falta hacerlo en cada tabla.

---

## Parte C · Crea tu widget (con el botón de Netlify)

Netlify es la web donde va a vivir tu widget. GitHub es donde se guarda una copia del código. Con un botón se crea todo.

### C1 · Pulsa el botón

👉 **[Pulsa aquí para crear tu widget](https://app.netlify.com/start/deploy?repository=https://github.com/byalbaugc/grid)**

Se abre una página de Netlify con el título "Deploy to Netlify".

### C2 · Entra en Netlify

- Si ya tienes cuenta de Netlify, entra con ella.
- Si no tienes, pulsa para registrarte. Lo más fácil es elegir **Sign up with GitHub** o **Sign up with email** y seguir los pasos.

### C3 · Conecta con GitHub

1. Verás un botón que pone **Connect to GitHub**. Púlsalo.
2. Se abre una ventana de GitHub.
   - **Si no tienes cuenta de GitHub:** pulsa **Sign up**, escribe tu email, una contraseña y un nombre de usuario, y confirma el código que te llega al correo. Después vuelve al paso 1.
   - **Si ya tienes:** inicia sesión.
3. GitHub te pregunta si das permiso a Netlify. Pulsa el botón verde (**Authorize Netlify** o **Install & Authorize**). Deja marcadas las opciones que vienen por defecto.

### C4 · Rellena el formulario

Netlify te enseña **Configure your project**. Casi todo viene ya rellenado: **no lo toques**. Solo tienes que rellenar dos casillas (están más abajo, en una sección de variables):

| Casilla | Qué poner |
|---|---|
| **NOTION_TOKEN** | Pega el token que guardaste en la Parte A. |
| **GRID_KEY** | Inventa una clave tú: letras y números, sin espacios, larga (por ejemplo `mi2026claveSecreta84`). Escríbela en tu bloc de notas con la etiqueta `CLAVE`. |

### C5 · Publícalo

1. Pulsa el botón de abajo del formulario: **Save & Deploy** (o **Deploy**).
2. Espera 1 o 2 minutos. Verás que se va montando.
3. Cuando salga **Your project is live!** (o **Published**), ya está.

### C6 · Copia la dirección de tu widget

1. En la página de tu proyecto, debajo del nombre, verás una dirección que acaba en `.netlify.app`, por ejemplo `https://algo-bonito-1234.netlify.app`.
2. Cópiala y pégala en tu bloc de notas con la etiqueta `DIRECCIÓN`.

✅ Ya tienes widget. Falta enseñárselo a Notion.

---

## Parte D · Ponlo dentro de tu Hub

### D1 · Prepara la dirección completa

La dirección sola no te deja entrar: hay que añadir tu clave. Es así:

`TU-DIRECCIÓN` + `/?k=` + `TU-CLAVE`

Ejemplo con los datos de arriba:
`https://algo-bonito-1234.netlify.app/?k=mi2026claveSecreta84`

**Antes de pegarla en Notion, ábrela en una pestaña nueva del navegador.** Si ves una cuadrícula (aunque esté vacía), va bien.

### D2 · Pégala en Notion

1. Ve a tu página @creadora, a la sección **CALENDARIO DE CONTENIDO**.
2. Haz clic en una línea en blanco.
3. Escribe `/embed` y pulsa Enter (en Notion en español también sirve `/insertar`).
4. Pega la dirección completa del paso D1.
5. Pulsa el botón **Insertar enlace** que sale.
6. Para que quepa la cuadrícula: pasa el ratón por el borde de abajo del cuadro, y cuando cambie el cursor, arrastra hacia abajo.

✅ Ya lo ves dentro de Notion.

---

## Parte E · Pon tu perfil y tus destacadas

1. En el Hub, abre la tabla **PERFIL GRID**.
2. Crea una fila con **Tipo = Perfil** y rellena:
   - **Nombre:** tu usuario de Instagram (por ejemplo `@tuusuario`).
   - **Nombre visible:** tu nombre.
   - **Bio:** tu bio (puedes hacer saltos de línea).
   - **Enlace:** el enlace de tu bio.
   - **Imagen:** tu foto de perfil (arrastra la imagen a esa casilla).
3. Crea una fila por cada destacada con **Tipo = Destacada** y rellena:
   - **Nombre:** el texto que sale debajo del círculo.
   - **Imagen:** la portada del círculo.
   - **Orden:** un número (1, 2, 3...) para ordenarlas.
4. Vuelve al widget y pulsa **Actualizar**.

El menú **···** del widget te deja ocultar la bio o las destacadas, y cambiar a modo oscuro.

---

## Cómo se usa cada día

- **Para que una pieza salga en el widget**, en CONTENIDO tiene que tener **Plataforma = Instagram**, un **Estado** de *Borradores*, *Programado* o *Subido*, y una imagen en **Portada**.
- **Tocar una publicación** abre su ficha. Si rellenas la columna **Captions**, el copy sale debajo con el botón **Copiar caption**.
- **Planificar:** arrastra los borradores y programados para ordenarlos. Se cambian sus fechas en CONTENIDO. Los subidos no se mueven.
- **Actualizar:** si cambias algo en Notion, pulsa este botón para verlo.

---

## Si algo no sale

| Qué ves | Por qué pasa | Qué hacer |
|---|---|---|
| "Falta la clave en la dirección del widget" | Falta el `?k=` | Añade `/?k=` y tu clave al final de la dirección (Parte D1). |
| "Enlace no válido" | La clave no coincide | Entra en Netlify → tu proyecto → **Project configuration** → **Environment variables** y mira `GRID_KEY`. Tiene que ser igual que la de la dirección. |
| "No encuentro la base CONTENIDO" | Falta darle acceso a la página | Repite la Parte B. |
| "El token de Notion no es válido" | Token mal pegado | En Netlify → **Environment variables** cambia `NOTION_TOKEN`, y luego **Deploys** → **Trigger deploy** → **Deploy site**. |
| Cuadrícula vacía | Ninguna pieza cumple las condiciones | Comprueba Plataforma, Estado y Portada (ver "Cómo se usa"). |
| Cuadros grises sin imagen | Falta la `Portada` | Sube la imagen a Portada y pulsa Actualizar. |
| He cambiado una variable y no se nota | Netlify solo la aplica al publicar de nuevo | **Deploys** → **Trigger deploy** → **Deploy site**. |

**Importante:** la dirección con tu clave es solo para ti. No compartas esa página de Notion públicamente. Si se te escapa, cambia `GRID_KEY` en Netlify, vuelve a publicar y actualiza el embed.

Netlify tiene un plan gratuito. Si en algún momento te avisa de que has superado su límite, tendrás que elegir un plan desde tu cuenta de Netlify: eso lo decide Netlify, no el widget.

---

## Para curiosas: qué lee de tu Notion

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
