interface Producto {
  id: number;
  nombre: string;
  precio: number;
  stock: number;
  categoria: string;
}

interface ItemCarrito {
  productoId: number;
  cantidad: number;
}

// Catálogo inicial de la tienda
const catalogo: Producto[] = [
  { id: 1, nombre: "Teclado Mecánico", precio: 45.00, stock: 10, categoria: "Periféricos" },
  { id: 2, nombre: "Mouse Inalámbrico", precio: 18.50, stock: 15, categoria: "Periféricos" },
  { id: 3, nombre: "Memoria USB 64GB", precio: 12.00, stock: 0, categoria: "Almacenamiento" },
  { id: 4, nombre: "Audífonos Diadema", precio: 29.00, stock: 8, categoria: "Audio" }
];

// Agregar un producto nuevo mediante .push()
catalogo.push({
  id: 5,
  nombre: "Base Enfriadora Laptop",
  precio: 22.00,
  stock: 6,
  categoria: "Accesorios"
});

// Obtener productos con existencias usando .filter()
const productosDisponibles: Producto[] = catalogo.filter(
  (producto: Producto): boolean => producto.stock > 0
);
console.log("=== PRODUCTOS CON EXISTENCIAS DISPONIBLES ===");
productosDisponibles.forEach((p: Producto): void => {
  console.log(`- [${p.id}] ${p.nombre} ($${p.precio.toFixed(2)}) | Stock: ${p.stock}`);
});

// Función de búsqueda por ID mediante .find()
function buscarProductoPorId(id: number): Producto | undefined {
  return catalogo.find((producto: Producto): boolean => producto.id === id);
}

// Simulación de carrito de compras
const carrito: ItemCarrito[] = [
  { productoId: 1, cantidad: 2 },
  { productoId: 2, cantidad: 1 },
  { productoId: 5, cantidad: 3 }
];

interface DetallePedido {
  nombre: string;
  cantidad: number;
  subtotal: number;
}

// Generar detalle usando .map() verificando existencia previa con .find()
const detallePedido: DetallePedido[] = carrito.map((item: ItemCarrito): DetallePedido => {
  const productoEncontrado: Producto | undefined = buscarProductoPorId(item.productoId);

  if (productoEncontrado === undefined) {
    return {
      nombre: `Producto desconocido (ID ${item.productoId})`,
      cantidad: item.cantidad,
      subtotal: 0
    };
  }

  return {
    nombre: productoEncontrado.nombre,
    cantidad: item.cantidad,
    subtotal: productoEncontrado.precio * item.cantidad
  };
});

// Calcular el total mediante .reduce()
const totalPagar: number = detallePedido.reduce(
  (acumulado: number, linea: DetallePedido): number => acumulado + linea.subtotal,
  0
);

// Descontar unidades compradas del inventario con .forEach()
carrito.forEach((item: ItemCarrito): void => {
  const producto: Producto | undefined = buscarProductoPorId(item.productoId);
  if (producto !== undefined && producto.stock >= item.cantidad) {
    producto.stock -= item.cantidad;
  }
});

// Resultados finales
console.log("\n=== DETALLE DEL PEDIDO ===");
detallePedido.forEach((linea: DetallePedido): void => {
  console.log(`${linea.nombre} x${linea.cantidad} -> Subtotal: $${linea.subtotal.toFixed(2)}`);
});
console.log(`TOTAL A PAGAR: $${totalPagar.toFixed(2)}`);

console.log("\n=== EXISTENCIAS ACTUALIZADAS EN INVENTARIO ===");
catalogo.forEach((p: Producto): void => {
  console.log(`- ${p.nombre}: ${p.stock} unidades restantes`);
});