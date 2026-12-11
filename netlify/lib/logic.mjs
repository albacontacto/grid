// Lógica pura del widget (sin red): normalizar estados, ordenar y repartir fechas al reordenar.

/** Quita emojis, acentos y mayúsculas: "Programado 📅" -> "programado" */
export const norm = (s) =>
  String(s || "")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^\p{L}\p{N}\s]/gu, "")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();

/** Estados que enseña el widget: borradores, programado, subido */
export function statusKey(name) {
  const n = norm(name);
  if (n.startsWith("borrador")) return "draft";
  if (n.startsWith("programad")) return "scheduled";
  if (n.startsWith("subid")) return "posted";
  return null;
}

const ts = (d) => (d && d.start ? Date.parse(d.start) : null);

/** Arriba: lo que aún no tiene fecha; luego de más reciente a más antiguo (como en Instagram). */
export function sortItems(items) {
  return [...items].sort((a, b) => {
    const ta = ts(a.date), tb = ts(b.date);
    if (ta === null && tb !== null) return -1;
    if (tb === null && ta !== null) return 1;
    if (ta !== null && tb !== null && ta !== tb) return tb - ta;
    const ca = Date.parse(a.createdTime || 0) || 0, cb = Date.parse(b.createdTime || 0) || 0;
    if (ca !== cb) return cb - ca;
    return String(a.id).localeCompare(String(b.id));
  });
}

/** Solo se pueden mover los borradores y programados que ya tienen fecha. Los subidos quedan fijos. */
export const isMovable = (it) => (it.status === "draft" || it.status === "scheduled") && !!it.date;

const sameDate = (a, b) =>
  (a?.start || null) === (b?.start || null) &&
  (a?.end || null) === (b?.end || null) &&
  (a?.time_zone || null) === (b?.time_zone || null);

export class StaleError extends Error {}

/**
 * Reparte las fechas existentes entre las publicaciones movibles según el nuevo orden
 * (de arriba a abajo = de más reciente a más antigua).
 * - orderIds: ids de las movibles, en el orden nuevo.
 * - Si dos acaban con la misma fecha, se les pone hora distinta para que el orden se pueda guardar.
 * Devuelve [{ id, date }] solo de las que cambian.
 */
export function planReorder(items, orderIds, tz = "Europe/Madrid") {
  const mov = sortItems(items).filter(isMovable);
  const ids = new Set(mov.map((i) => i.id));
  if (
    orderIds.length !== mov.length ||
    new Set(orderIds).size !== orderIds.length ||
    orderIds.some((id) => !ids.has(id))
  ) throw new StaleError("La lista ha cambiado. Actualiza y vuelve a intentarlo.");

  const slots = mov.map((i) => ({ ...i.date })); // fechas de arriba (reciente) a abajo (antigua)
  const assigned = orderIds.map((id, idx) => ({ id, date: { ...slots[idx] } }));

  // Empates: mismo "start" en posiciones seguidas -> separar por minutos (el de arriba, el más tarde)
  let i = 0;
  while (i < assigned.length) {
    let j = i;
    while (j + 1 < assigned.length && assigned[j + 1].date.start === assigned[i].date.start) j++;
    const n = j - i + 1;
    if (n > 1) {
      const baseStart = assigned[i].date.start;
      const dateOnly = baseStart.length <= 10;
      const baseMs = Date.parse(dateOnly ? `${baseStart}T12:00:00Z` : baseStart);
      for (let k = 0; k < n; k++) {
        const d = assigned[i + k].date;
        const ms = baseMs + (n - 1 - k) * 60000;
        if (dateOnly) {
          // mediodía en la zona horaria de Alba, con minutos distintos
          const mins = (n - 1 - k);
          d.start = `${baseStart}T12:${String(mins).padStart(2, "0")}:00`;
          d.time_zone = tz;
          delete d.end;
        } else {
          d.start = new Date(ms).toISOString();
          d.time_zone = null;
        }
      }
    }
    i = j + 1;
  }

  const byId = new Map(items.map((x) => [x.id, x]));
  return assigned.filter((a) => !sameDate(byId.get(a.id).date, a.date));
}

/** Aplica los cambios a una copia de la lista (para devolverla sin volver a preguntar a Notion). */
export function applyUpdates(items, updates) {
  const m = new Map(updates.map((u) => [u.id, u.date]));
  return items.map((it) => (m.has(it.id) ? { ...it, date: m.get(it.id) } : it));
}
