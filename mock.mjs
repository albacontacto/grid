// Datos de ejemplo SOLO para probar sin Notion (GRID_MOCK=1). En producción no se usa.
const svg = (c1, c2, label) =>
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='600' height='800'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='${c1}'/><stop offset='1' stop-color='${c2}'/></linearGradient></defs><rect width='600' height='800' fill='url(#g)'/><text x='300' y='420' font-family='Georgia' font-style='italic' font-size='54' text-anchor='middle' fill='#493A21'>${label}</text></svg>`
  );

const pal = [["#D8D0EA", "#F6E7B8"], ["#F6E7B8", "#C8B09A"], ["#FFFBD8", "#D8D0EA"], ["#C8B09A", "#D8D0EA"], ["#FFFBEB", "#C9A55C"]];
const mk = (n, title, status, date, format, covers = 1, extra = {}) => ({
  id: "mock-" + n,
  title,
  status, // texto original de Notion
  format,
  date: date ? { start: date, end: null, time_zone: null } : null,
  caption: "Caption de ejemplo para «" + title + "» ✨\n\nSegunda línea con salto y #hashtags #ugc",
  covers: Array.from({ length: covers }, (_, i) => ({ type: "image", url: svg(...pal[(n + i) % pal.length], title.slice(0, 18)) })),
  url: "https://www.notion.so/mock-" + n,
  createdTime: `2026-11-${String(10 + (n % 18)).padStart(2, "0")}T10:00:00Z`,
  ...extra,
});

const circle = (c1, c2, ch) =>
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='${c1}'/><stop offset='1' stop-color='${c2}'/></linearGradient></defs><rect width='200' height='200' fill='url(#g)'/><text x='100' y='125' font-family='Georgia' font-size='80' text-anchor='middle' fill='#fff'>${ch}</text></svg>`
  );

export const mockProfile = () => ({
  username: "@by.albaugc",
  name: "Alba Camero",
  bio: "Creadora UGC en Granada ✨\nGuiones, reels y marcas con las que sí conecto\n💌 Colabs y kit en el enlace",
  link: "https://latiendo.albacamero.com",
  avatar: circle("#D8D0EA", "#C9A55C", "A"),
  highlights: [
    { name: "Kit UGC", image: circle("#F6E7B8", "#C8B09A", "K"), url: "" },
    { name: "Colabs", image: circle("#D8D0EA", "#655884", "C"), url: "" },
    { name: "Sobre mí", image: "", url: "" },
  ],
});

export const makeMock = () => [
  mk(1, "Quién soy", "Borradores 📝", null, "Reel"),
  mk(2, "Cómo cobrar sin miedo", "Programado 📅", "2026-12-18", "Carrusel", 4),
  mk(3, "Mi kit de UGC", "Programado 📅", "2026-12-16", "Reel"),
  mk(4, "3 errores al pitchear", "Borradores 📝", "2026-12-14", "Carrusel", 3),
  mk(5, "Día en mi vida UGC", "Programado 📅", "2026-12-12", "Reel"),
  mk(6, "Mis tarifas 2027", "Subido ⬆️", "2026-12-09", "Photo"),
  mk(7, "El contrato que uso", "Subido ⬆️", "2026-12-07", "Carrusel", 5),
  mk(8, "Cómo conseguí +50 marcas", "Subido ⬆️", "2026-12-04", "Reel"),
  mk(9, "Bio que vende", "Subido ⬆️", "2026-12-02", "Photo"),
  mk(10, "Mi Hub de Notion", "Subido ⬆️", "2026-11-29", "Carrusel", 6),
  mk(11, "Pitching en 8 pasos", "Subido ⬆️", "2026-11-26", "Reel"),
  mk(12, "Detrás de cámaras", "Subido ⬆️", "2026-11-23", "Photo", 0),
];
