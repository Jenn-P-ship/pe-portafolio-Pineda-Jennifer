// Parámetro con valor por defecto del 10 %
function calcularPrecioConDescuento(precio: number, porcentajeDescuento: number = 10): number {
  const montoDescuento: number = precio * (porcentajeDescuento / 100);
  const precioFinal: number = precio - montoDescuento;
  return precioFinal;
}

// Prueba con descuento predeterminado (10 %) y con un porcentaje distinto (25 %)
const compraNormal: number = calcularPrecioConDescuento(40);
const compraPromocion: number = calcularPrecioConDescuento(40, 25);

console.log(`Total con descuento predeterminado (10 %): $${compraNormal.toFixed(2)}`);
console.log(`Total con descuento especial (25 %): $${compraPromocion.toFixed(2)}`);