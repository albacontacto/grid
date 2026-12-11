// Cabecera del widget (perfil + destacadas) a partir de las filas de la base PERFIL GRID de Notion.
// Fila con Tipo = Perfil  -> @usuario (Nombre), nombre visible, bio, enlace y foto (Imagen)
// Filas con Tipo = Destacada -> nombre (Nombre), portada (Imagen), enlace opcional, orden (Orden)

const txt = (arr) => (arr || []).map((t) => t.plain_text).join("");
const firstFile = (prop) => {
  const f = (prop?.files || [])[0];
  if (!f) return "";
  return (f.type === "external" ? f.external?.url : f.file?.url) || "";
};

export function parseProfile(pages, P = {}) {
  const N = {
    title: P.title || "Nombre",
    type: P.type || "Tipo",
    display: P.display || "Nombre visible",
    bio: P.bio || "Bio",
    link: P.link || "Enlace",
    image: P.image || "Imagen",
    order: P.order || "Orden",
  };
  const rows = (pages || []).map((pg) => {
    const p = pg.properties || {};
    return {
      type: p[N.type]?.select?.name || "",
      title: txt(p[N.title]?.title).trim(),
      display: txt(p[N.display]?.rich_text).trim(),
      bio: txt(p[N.bio]?.rich_text).replace(/\s+$/g, ""),
      link: p[N.link]?.url || "",
      image: firstFile(p[N.image]),
      order: typeof p[N.order]?.number === "number" ? p[N.order].number : null,
      created: pg.created_time || "",
    };
  });

  const norm = (s) => String(s || "").toLowerCase();
  const me = rows.find((r) => norm(r.type) === "perfil");
  const highlights = rows
    .filter((r) => norm(r.type) === "destacada" && r.title)
    .sort((a, b) => (a.order ?? 1e9) - (b.order ?? 1e9) || a.created.localeCompare(b.created))
    .map((r) => ({ name: r.title, image: r.image, url: r.link }));

  if (!me && !highlights.length) return null;
  return {
    username: me?.title || "",
    name: me?.display || "",
    bio: me?.bio || "",
    link: me?.link || "",
    avatar: me?.image || "",
    highlights,
  };
}
