// ============================================================
//  PREISLISTE – nur diese Datei muss man zum Ändern anfassen.
//  Preise in Euro, Dezimalpunkt statt Komma (3.50 statt 3,50).
// ============================================================

// Pfand pro Becher/Glas. Auf 0 setzen, wenn es kein Pfand gibt.
const PFAND = 2.00;

// farbe = Farbe der Buttons, pfand = wird bei diesen Getränken Pfand berechnet?
// Getränk: [Name, Preis, Icon]  – Icon = Dateiname aus dem Ordner icons/ (ohne .svg), optional.
// Weitere Icons gibt es auf https://lucide.dev/icons – SVG herunterladen und in icons/ legen.
const KATEGORIEN = [
  { name: "Softdrinks", farbe: "#f05a28", pfand: true, getraenke: [
    ["Cola",         3.00, "cup-soda"],
    ["Apfelschorle", 3.00, "apple"],
  ]},
  { name: "Bier", farbe: "#ffc107", pfand: true, getraenke: [
    ["Radler", 3.50, "citrus"],
    ["Pils",   3.50, "beer"],
    ["Bier",   3.50, "beer"],
  ]},
  { name: "Wein", farbe: "#b02a5b", pfand: false, getraenke: [
    ["Weißwein", 15.00, "bottle-wine"],
    ["Rosé",     15.00, "bottle-wine"],
  ]},
  { name: "Wasser", farbe: "#17a2b8", pfand: true, getraenke: [
    ["Wasser still",    2.50, "droplet"],
    ["Wasser sprudel",  2.50, "droplets"],
  ]},
  { name: "Longdrinks", farbe: "#6f42c1", pfand: true, getraenke: [
    ["Longdrink", 6.00, "martini"],
  ]},
  { name: "Espresso", farbe: "#795548", pfand: false, getraenke: [
    ["Espresso", 2.00, "coffee"],
  ]},
  { name: "Shots", farbe: "#e83e8c", pfand: false, getraenke: [
    ["Shot", 2.50, "glass-water"],
  ]},
];
