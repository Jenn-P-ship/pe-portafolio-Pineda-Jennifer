/*
  ANÁLISIS DE RESPONSABILIDADES DE LAS FUNCIONES:
  1. mostrarEncabezado(): No recibe parámetros y retorna void es decir que solo imprime.
  2. validarConvertirPrecio(precioTexto: string): Recibe texto, lo convierte y valida; retorna number, 0 si es inválido.
  3. clasificarCliente(codigoTipo: string): Recibe el tipo o código del cliente y retorna string con su categoría.
  4. calcularTotalVenta(precio: number, cantidad: number, categoria: string): Recibe datos numéricos y categoría; retorna number con el total final.
  5. mostrarResumenFinal(...): Recibe los datos finales de la venta y retorna void (solo muestra el resumen).
*/

function mostrarEncabezado(): void {
  console.log("=========================================");
  console.log("      SISTEMA DE REGISTRO DE VENTAS      ");
  console.log("=========================================");
}

function validarConvertirPrecio(precioIngresado: string): number {
  const precioNumerico: number = Number(precioIngresado);

  if (isNaN(precioNumerico) || precioNumerico <= 0) {
    return 0;
  }

  return precioNumerico;
}

function clasificarCliente(tipoIngresado: string): string {
  if (tipoIngresado === "VIP" || tipoIngresado === "vip") {
    return "Cliente VIP";
  } else if (tipoIngresado === "FRECUENTE" || tipoIngresado === "frecuente") {
    return "Cliente Frecuente";
  } else {
    return "Cliente Regular";
  }
}

function calcularTotalVenta(
  precioUnitario: number,
  cantidad: number,
  categoriaCliente: string
): number {
  const subtotal: number = precioUnitario * cantidad;
  let porcentajeDescuento: number = 0;

  if (categoriaCliente === "Cliente VIP") {
    porcentajeDescuento = 0.15;
  } else if (categoriaCliente === "Cliente Frecuente") {
    porcentajeDescuento = 0.10;
  } else {
    porcentajeDescuento = 0;
  }

  const descuento: number = subtotal * porcentajeDescuento;
  const total: number = subtotal - descuento;
  return total;
}

function mostrarResumenFinal(
  nombreCliente: string,
  categoriaCliente: string,
  precioUnitario: number,
  cantidad: number,
  totalPagar: number
): void {
  console.log("\n--- RESUMEN FINAL DE LA VENTA ---");
  console.log(`Cliente: ${nombreCliente}`);
  console.log(`Clasificación: ${categoriaCliente}`);
  console.log(`Precio unitario: $${precioUnitario.toFixed(2)}`);
  console.log(`Cantidad comprada: ${cantidad}`);
  console.log(`Total a pagar: $${totalPagar.toFixed(2)}`);
  console.log("---------------------------------");
}

// --- Ejecución ---
mostrarEncabezado();

const nombreCliente: string = "Carlos Mendoza";
const precioEntrada: string = "25.50";
const cantidadProductos: number = 3;
const tipoClienteEntrada: string = "FRECUENTE";

const precioValidado: number = validarConvertirPrecio(precioEntrada);

if (precioValidado === 0) {
  console.log("Error: El precio ingresado no es válido. No se puede procesar la venta.");
} else {
  const categoria: string = clasificarCliente(tipoClienteEntrada);
  const totalFinal: number = calcularTotalVenta(precioValidado, cantidadProductos, categoria);
  mostrarResumenFinal(nombreCliente, categoria, precioValidado, cantidadProductos, totalFinal);
}