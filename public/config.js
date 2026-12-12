// ============================================================
//  POSADA AWARDS 2026 – CONFIGURACIÓN
//  Solo edita este archivo: nombres y categorías.
// ============================================================

// Los nombres (en orden alfabético para encontrarlos rápido).
export const NAMES = [
  "Aldo", "Alejandra", "Alexis", "Carlos", "Channy", "Devi", "Euge",
  "Fran", "François", "Gustavo", "Johannes", "Laura", "Lea", "Luisa",
  "Marce", "Maricruz", "Patrick", "Sara", "Sinead", "Stephen", "Tim",
];

// Las categorías, en el orden en que se revelan.
// part: "vivo" = lo que pasó esa noche, "grupo" = personalidad.
export const CATEGORIES = [
  { id: "entrada",     part: "vivo",  title: "La Entrada Triunfal",            hint: "La llegada más icónica" },
  { id: "noactor",     part: "vivo",  title: "Gracias, Pero No Seas Actor",    hint: "La peor actuación en charades" },
  { id: "poker",       part: "vivo",  title: "Best Poker Face",                hint: "Quien mejor disimuló en el reto del mezcal" },
  { id: "risa",        part: "vivo",  title: "La Risa Más Contagiosa",         hint: "Si se ríe, nos reímos todos" },
  { id: "baile",       part: "vivo",  title: "Dance Floor Energy",             hint: "Los mejores pasos de baile" },
  { id: "oscar",       part: "vivo",  title: "And the Oscar Goes To…",         hint: "La mejor actuación en charades" },
  { id: "standup",     part: "grupo", title: "Stand-Up Energy",                hint: "Hace comedia de cualquier conversación" },
  { id: "blackcat",    part: "grupo", title: "Black Cat Energy",               hint: "Reservado, observador y misterioso" },
  { id: "mom",         part: "grupo", title: "Mom Energy",                     hint: "Cuida a todos y siempre pide que avises al llegar" },
  { id: "butterfly",   part: "grupo", title: "Social Butterfly Energy",        hint: "Hasta el conductor del Uber termina siendo su mejor amigo" },
  { id: "ultima",      part: "grupo", title: "“La Última y Nos Vamos”",        hint: "Siempre termina cerrando el lugar" },
  { id: "main",        part: "grupo", title: "Main Character Energy",          hint: "Vive como si protagonizara su propia película 👑" },
];

export const SKIP = "__skip__";
export const SKIP_LABEL = { vivo: "No me fijé / saltar", grupo: "No conozco lo suficiente / saltar" };
