/*
  ANÁLISIS DEL CASO VACÍO:
  Si no se proporciona ningún valor (ventas.length === 0), no existe una venta máxima.
  En lugar de retornar 0 (que podría confundirse con una venta real de $0.00),
  la función retorna null para indicar claramente que no hubo registros.
*/
function obtenerMayorVenta(...ventas: number[]): number | null {
  if (ventas.length === 0) {
    return null;
  }

  let mayorVenta: number = ventas[0];

  for (let i: number = 1; i < ventas.length; i++) {
    if (ventas[i] > mayorVenta) {
      mayorVenta = ventas[i];
    }
  }

  return mayorVenta;
}

// Prueba con ventas registradas
const mayorDia1: number | null = obtenerMayorVenta(15.50, 42.00, 18.75, 89.90, 34.20);
if (mayorDia1 !== null) {
  console.log(`La venta de mayor valor del día fue: $${mayorDia1.toFixed(2)}`);
} else {
  console.log("No se registraron ventas durante el día.");
}

// Prueba sin proporcionar valores
const mayorDia2: number | null = obtenerMayorVenta();
if (mayorDia2 !== null) {
  console.log(`La venta de mayor valor del día fue: $${mayorDia2.toFixed(2)}`);
} else {
  console.log("Aviso: No se proporcionó ningún valor de venta para evaluar.");
}