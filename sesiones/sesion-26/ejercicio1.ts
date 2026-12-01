// Lista tipada inicial de productos
const productosTienda: string[] = [
  "Cuaderno universitario",
  "Bolígrafo azul",
  "Carpeta plástica",
  "Marcador permanente"
];

// Agrego un nuevo producto para comprobar que el recorrido se adapta automáticamente
productosTienda.push("Calculadora científica");

console.log("=== INVENTARIO ACTUAL DE LA TIENDA ===");

// Recorrido con for...of: funciona sin importar cuántos productos se agreguen
for (const producto of productosTienda) {
  console.log(`- Producto disponible: ${producto}`);
}