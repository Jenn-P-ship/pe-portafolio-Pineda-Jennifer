// Parámetro obligatorio (precioBase) y parámetro opcional (porcentajeImpuesto?: number)
function calcularPrecioFinal(precioBase: number, porcentajeImpuesto?: number): number {
  if (porcentajeImpuesto !== undefined) {
    const impuesto: number = precioBase * (porcentajeImpuesto / 100);
    return precioBase + impuesto;
  }

  return precioBase;
}

// Pruebas omitiendo y proporcionando el impuesto
const precioSinImpuesto: number = calcularPrecioFinal(24.75);
const precioConImpuesto: number = calcularPrecioFinal(24.75, 13);

console.log(`Precio final sin impuesto: $${precioSinImpuesto.toFixed(2)}`);
console.log(`Precio final con 13 % de impuesto: $${precioConImpuesto.toFixed(2)}`);