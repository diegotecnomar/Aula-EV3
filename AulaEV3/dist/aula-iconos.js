const categoryIcons = {
  "Inicio": "M8 5l12 7-12 7z",
  "Eventos": "M13 2 4 14h7l-1 8 10-12h-7z",
  "Motores": "M3 9h3m12 0h3m-18 6h3m12 0h3M6 6h12v12H6z M9 15V9l3 3 3-3v6",
  "Movimiento": "M3 17h14m-4-4 4 4-4 4M21 7H7m4-4L7 7l4 4",
  "Sensores": "M4 16a8 8 0 0 1 16 0M7 16a5 5 0 0 1 10 0M10 16a2 2 0 0 1 4 0M12 19h.01",
  "Sonido": "M3 9h4l5-4v14l-5-4H3z M16 9a4 4 0 0 1 0 6m2-8a7 7 0 0 1 0 10",
  "Control": "M5 8a7 7 0 1 1-1 7M5 3v5h5",
  "Operadores": "M6 4v6M3 7h6m6 0h6M3 16h6m6 0h6m-6 4h6",
  "Pantalla": "M3 4h18v13H3z M8 21h8m-4-4v4",
  "Datos": "M3 18h18M6 15v-4m6 4V6m6 9V3",
  "Registro": "M6 3h12v18H6z M9 8h6m-6 4h6m-6 4h4",
  "Variables": "M4 5h4l8 14h4M4 19h4l8-14h4",
  "Mis bloques": "M4 5h7v7H4z M13 5h7v7h-7z M8 14h8v6H8z",
  "Parámetros": "M4 6h16M4 12h16M4 18h16M8 4v4m8 2v4m-5 2v4"
};
function aulaIcon(path) {
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("aria-hidden", "true");
  const stroke = document.createElementNS(ns, "path");
  stroke.setAttribute("d", path);
  svg.append(stroke);
  return svg;
}
function decorateCategories() {
  for (const row of document.querySelectorAll(".blocklyToolboxCategory, .blocklyTreeRow")) {
    if (row.querySelector(".aula-category") || row.querySelector(".blocklyTreeRow")) continue;
    const label = row.querySelector(".blocklyToolboxCategoryLabel, .blocklyTreeLabel");
    const path = categoryIcons[label?.textContent.trim()];
    if (!path) continue;
    const icon = document.createElement("span");
    icon.className = "aula-category";
    icon.append(aulaIcon(path));
    label.before(icon);
  }
}
new MutationObserver(decorateCategories).observe(document.body, {subtree:true, childList:true});
decorateCategories();
