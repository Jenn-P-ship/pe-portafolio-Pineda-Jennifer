// Tupla indivisible: [nombre_del_producto, precio_unitario, cantidad_ordenada]
const ordenPupusas: [string, number, number] = ["Pupusas revueltas", 0.75, 6];

// Función que recibe exactamente la tupla tipada como argumento
function procesarCobroPupuseria(lineaCompra: [string, number, number]): void {
  const producto: string = lineaCompra[0];
  const precioUnitario: number = lineaCompra[1];
  const cantidad: number = lineaCompra[2];
  const totalPagar: number = precioUnitario * cantidad;

  console.log("=== TICKET DE COBRO - PUPUSERÍA SAN MIGUEL ===");
  console.log(`Producto: ${producto}`);
  console.log(`Precio unitario: $${precioUnitario.toFixed(2)}`);
  console.log(`Cantidad ordenada: ${cantidad}`);
  console.log(`Total a pagar: $${totalPagar.toFixed(2)}`);
}

// Ejecución de la función con la orden
procesarCobroPupuseria(ordenPupusas);