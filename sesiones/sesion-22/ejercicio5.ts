// Arreglo compuesto exclusivamente por tuplas:
// [codigo_sku, nombre_herramienta, precio_dolares, stock_disponible]
const inventarioFerreteria: [string, string, number, number][] = [
  ["FER-001", "Martillo de uña 16 oz", 8.50, 14],
  ["FER-002", "Destornillador Phillips #2", 3.25, 30],
  ["FER-003", "Taladro percutor 1/2 pulgada", 65.00, 5],
  ["FER-004", "Cinta métrica 5 metros", 4.75, 22]
];

let valorTotalStock: number = 0;

console.log("=====================================================================");
console.log("         REPORTE DE INVENTARIO - FERRETERÍA DE SAN MIGUEL            ");
console.log("=====================================================================");

for (let i: number = 0; i < inventarioFerreteria.length; i++) {
  const producto: [string, string, number, number] = inventarioFerreteria[i];
  const sku: string = producto[0];
  const nombre: string = producto[1];
  const precio: number = producto[2];
  const stock: number = producto[3];

  const subtotalProducto: number = precio * stock;
  valorTotalStock += subtotalProducto;

  console.log(
    `SKU: ${sku} | ${nombre} | Precio: $${precio.toFixed(2)} | Stock: ${stock} uds. | Subtotal: $${subtotalProducto.toFixed(2)}`
  );
}

console.log("=====================================================================");
console.log(`VALOR MONETARIO TOTAL RETENIDO EN STOCK: $${valorTotalStock.toFixed(2)}`);
console.log("=====================================================================");