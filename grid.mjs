// Widget "Grid de Instagram" para Notion · lee la base CONTENIDO y deja reordenar (cambia las fechas).
// Variables de entorno en Netlify:
//   NOTION_TOKEN   (obligatoria)  token de la integración interna de Notion
//   GRID_KEY       (obligatoria)  clave secreta que va en la dirección del widget (?k=...)
//   NOTION_DB_ID   (opcional)     id de la base de contenido. Si no se pone, se busca sola una base llamada CONTENIDO
//   NOTION_PROFILE_DB_ID (opcional) id de la base PERFIL GRID. Si no se pone, se busca sola. "off" = sin cabecera
//   DB_TITLE, PROFILE_DB_TITLE (opcionales) nombres a buscar si tus bases se llaman distinto
//   P_TITLE, P_DATE, P_STATUS, P_FORMAT, P_PLATFORM, P_COVER, P_CAPTIONS, PLATFORM_VALUE, TZ_NAME (opcionales: nombres de propiedades)
import { timingSafeEqual } from "node:crypto";
import { statusKey, sortItems, isMovable, planReorder, applyUpdates, StaleError } from "../lib/logic.mjs";
import { makeMock, mockProfile } from "../lib/mock.mjs";
import { parseProfile } from "../lib/profile.mjs";

const E = (k, d) => (process.env[k] && String(process.env[k]).trim()) || d;
const cfg = () => ({
  token: E("NOTION_TOKEN", ""),
  key: E("GRID_KEY", ""),
  db: E("NOTION_DB_ID", "").replace(/-/g, ""),
  dbTitle: E("DB_TITLE", "CONTENIDO"),
  profileTitle: E("PROFILE_DB_TITLE", "PERFIL GRID"),
  version: E("NOTION_VERSION", "2022-06-28"),
  tz: E("TZ_NAME", "Europe/Madrid"),
  platform: E("PLATFORM_VALUE", "Instagram"),
  // base PERFIL GRID (cabecera: bio + destacadas). Si no existe, el widget solo enseña la cuadrícula.
  profileDb: E("NOTION_PROFILE_DB_ID", "").replace(/-/g, ""),
  P: {
    title: E("P_TITLE", "Título"),
    date: E("P_DATE", "Fecha de publicación"),
    status: E("P_STATUS", "Estado"),
    format: E("P_FORMAT", "Formato"),
    platform: E("P_PLATFORM", "Plataforma"),
    cover: E("P_COVER", "Portada"),
    captions: E("P_CAPTIONS", "Captions"),
  },
  mock: E("GRID_MOCK", "") === "1",
});

const json = (status, body) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
  });

function keyOk(given, expected) {
  if (!expected || !given) return false;
  const a = Buffer.from(String(given)), b = Buffer.from(String(expected));
  return a.length === b.length && timingSafeEqual(a, b);
}

async function notion(c, path, { method = "GET", body } = {}) {
  const r = await fetch("https://api.notion.com/v1" + path, {
    method,
    headers: { Authorization: `Bearer ${c.token}`, "Notion-Version": c.version, "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
  });
  let data = {};
  try { data = await r.json(); } catch {}
  if (!r.ok) {
    const e = new Error(data.message || `Notion ${r.status}`);
    e.status = r.status; e.code = data.code;
    throw e;
  }
  return data;
}

const dbCache = new Map();
const plain = (arr) => (arr || []).map((t) => t.plain_text).join("").trim();
const same = (a, b) => String(a).normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim().toLowerCase() === String(b).normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim().toLowerCase();

// Busca entre las bases que la conexión puede ver una que se llame `title` (y que tenga las columnas `needProps`).
async function findDb(c, title, needProps = []) {
  const key = title + "|" + needProps.join(",");
  if (dbCache.has(key)) return dbCache.get(key);
  const found = [];
  let cursor;
  do {
    const r = await notion(c, "/search", {
      method: "POST",
      body: { query: title, filter: { property: "object", value: "database" }, page_size: 100, ...(cursor ? { start_cursor: cursor } : {}) },
    });
    for (const d of r.results || []) {
      if (!same(plain(d.title), title)) continue;
      if (needProps.some((n) => !d.properties || !d.properties[n])) continue;
      found.push(d.id.replace(/-/g, ""));
    }
    cursor = r.has_more ? r.next_cursor : null;
  } while (cursor && found.length < 5);
  const uniq = [...new Set(found)];
  if (uniq.length === 1) { dbCache.set(key, uniq[0]); return uniq[0]; }
  return uniq;
}

class SetupError extends Error {
  constructor(message) { super(message); this.userMessage = message; }
}

async function contentDb(c) {
  if (c.db) return c.db;
  const r = await findDb(c, c.dbTitle, [c.P.date, c.P.status, c.P.platform]);
  if (typeof r === "string") return r;
  if (!r.length) throw new SetupError(`No encuentro la base "${c.dbTitle}". Conecta tu conexión de Notion a la página @creadora (••• → Conexiones) y vuelve a intentarlo.`);
  throw new SetupError(`Hay varias bases llamadas "${c.dbTitle}". Dime cuál usar poniendo NOTION_DB_ID en Netlify (Project configuration → Environment variables).`);
}

async function profileDbId(c) {
  if (c.profileDb === "off") return "";
  if (c.profileDb) return c.profileDb;
  const r = await findDb(c, c.profileTitle, []);
  if (typeof r === "string") return r;
  return Array.isArray(r) && r.length === 1 ? r[0] : "";
}

const VIDEO = /\.(mp4|mov|m4v|webm)(\?|$)/i;

function parsePage(c, page) {
  const p = page.properties || {};
  let coverProp = p[c.P.cover];
  if (!coverProp) coverProp = Object.values(p).find((x) => x?.type === "files"); // por si renombra la columna
  const files = (coverProp?.files || []).map((f) => {
    const url = f.type === "external" ? f.external?.url : f.file?.url;
    return url ? { url, type: VIDEO.test(f.name || "") || VIDEO.test(url.split("?")[0]) ? "video" : "image" } : null;
  }).filter(Boolean);
  if (!files.length && page.cover) {
    const u = page.cover.external?.url || page.cover.file?.url;
    if (u) files.push({ url: u, type: "image" });
  }
  const d = p[c.P.date]?.date;
  const statusName = p[c.P.status]?.status?.name || p[c.P.status]?.select?.name || "";
  return {
    id: page.id,
    title: (p[c.P.title]?.title || []).map((t) => t.plain_text).join("").trim() || "Sin título",
    status: statusName,
    format: p[c.P.format]?.select?.name || "",
    date: d ? { start: d.start, end: d.end || null, time_zone: d.time_zone || null } : null,
    covers: files,
    caption: (p[c.P.captions]?.rich_text || []).map((t) => t.plain_text).join("").trim(),
    url: page.url,
    createdTime: page.created_time,
  };
}

let mockData = null;

async function loadItems(c) {
  let raw;
  if (c.mock) {
    mockData = mockData || makeMock();
    raw = mockData;
  } else {
    raw = [];
    const db = await contentDb(c);
    let cursor;
    do {
      const body = {
        page_size: 100,
        filter: { property: c.P.platform, multi_select: { contains: c.platform } },
        ...(cursor ? { start_cursor: cursor } : {}),
      };
      const r = await notion(c, `/databases/${db}/query`, { method: "POST", body });
      raw.push(...r.results.map((pg) => parsePage(c, pg)));
      cursor = r.has_more ? r.next_cursor : null;
    } while (cursor && raw.length < 600);
  }
  const items = raw
    .map((it) => ({ ...it, statusName: it.status, status: statusKey(it.status) }))
    .filter((it) => it.status);
  return sortItems(items).map((it) => ({ ...it, movable: isMovable(it) }));
}

// La cabecera nunca debe romper la cuadrícula: si falla, se devuelve null y un aviso.
async function loadProfile(c) {
  if (c.mock) return { profile: mockProfile(), note: "" };
  try {
    const id = await profileDbId(c);
    if (!id) return { profile: null, note: c.profileDb === "off" ? "" : `No encuentro la base "${c.profileTitle}": añádela a tu página y conecta la conexión de Notion (••• → Conexiones).` };
    const r = await notion(c, `/databases/${id}/query`, { method: "POST", body: { page_size: 100 } });
    return { profile: parseProfile(r.results), note: "" };
  } catch (e) {
    console.error("[grid:perfil]", e.status || "", e.message);
    const note =
      e.status === 404 || e.status === 403
        ? "No puedo leer la base PERFIL GRID: conéctala a la integración (••• → Conexiones)."
        : "No se pudo cargar el perfil: " + e.message;
    return { profile: null, note };
  }
}

async function saveDates(c, updates) {
  if (c.mock) {
    for (const u of updates) { const t = mockData.find((x) => x.id === u.id); if (t) t.date = u.date; }
    return;
  }
  for (const u of updates) {
    const date = { start: u.date.start };
    if (u.date.end) date.end = u.date.end;
    if (u.date.time_zone) date.time_zone = u.date.time_zone;
    await notion(c, `/pages/${u.id}`, { method: "PATCH", body: { properties: { [c.P.date]: { date } } } });
    if (updates.length > 3) await new Promise((r) => setTimeout(r, 350)); // límite de Notion: ~3 peticiones por segundo
  }
}

function explain(e) {
  if (e.userMessage) return e.userMessage;
  if (e.status === 401) return "El token de Notion no es válido. Revisa NOTION_TOKEN en Netlify.";
  if (e.status === 403) return "La conexión no tiene permiso. Actívale 'Leer contenido' y 'Actualizar contenido' y conéctala a tu página (••• → Conexiones).";
  if (e.status === 404) return "Notion no encuentra la base. Conecta tu conexión a la página que contiene CONTENIDO (••• → Conexiones).";
  if (e.status === 400) return "Notion rechaza la consulta: " + e.message;
  return "No se pudo hablar con Notion: " + e.message;
}

export default async (req) => {
  const c = cfg();
  const url = new URL(req.url);
  if (!c.mock && (!c.token || !c.key)) return json(500, { ok: false, error: "Falta configurar NOTION_TOKEN y GRID_KEY en Netlify." });

  try {
    if (req.method === "GET") {
      if (!keyOk(url.searchParams.get("k"), c.mock ? c.key || "demo" : c.key)) return json(401, { ok: false, error: "clave" });
      const [items, prof] = await Promise.all([loadItems(c), loadProfile(c)]);
      return json(200, { ok: true, items, editable: true, tz: c.tz, profile: prof.profile, profileNote: prof.note });
    }

    if (req.method === "POST") {
      let b;
      try { b = await req.json(); } catch { return json(400, { ok: false, error: "json" }); }
      if (!keyOk(b.k, c.mock ? c.key || "demo" : c.key)) return json(401, { ok: false, error: "clave" });
      if (!Array.isArray(b.order)) return json(400, { ok: false, error: "orden" });

      const items = await loadItems(c); // siempre se parte de lo que hay AHORA en Notion
      let updates;
      try { updates = planReorder(items, b.order.map(String), c.tz); }
      catch (e) {
        if (e instanceof StaleError) return json(409, { ok: false, error: "desfasado", message: e.message });
        throw e;
      }
      if (updates.length) await saveDates(c, updates);
      const fresh = sortItems(applyUpdates(items, updates)).map((it) => ({ ...it, movable: isMovable(it) }));
      return json(200, { ok: true, changed: updates.length, items: fresh });
    }

    return json(405, { ok: false, error: "method" });
  } catch (e) {
    console.error("[grid]", e.status || "", e.message);
    return json(502, { ok: false, error: "notion", message: explain(e) });
  }
};

export const config = { path: "/api/grid" };
