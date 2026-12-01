// Función genérica que retorna un nuevo arreglo invertido sin mutar el original
function invertirHistorial<T>(coleccion: T[]): T[] {
  const resultadoInvertido: T[] = [];

  for (let i: number = coleccion.length - 1; i >= 0; i--) {
    resultadoInvertido.push(coleccion[i]);
  }

  return resultadoInvertido;
}

// Colecciones cronológicas de Tienda Galo 
const codigosDespacho: string[] = ["GALO-001", "GALO-002", "GALO-003", "GALO-004"];
const montosFactura: number[] = [25.50, 110.00, 48.75, 230.20];

// Ejecución de la función genérica
const codigosAuditoria: string[] = invertirHistorial(codigosDespacho);
const montosAuditoria: number[] = invertirHistorial(montosFactura);

// Verificación de inversión e inmutabilidad del arreglo original
console.log("Códigos originales:", codigosDespacho);
console.log("Códigos para auditoría (inverso):", codigosAuditoria);

console.log("\nMontos originales ($):", montosFactura);
console.log("Montos para auditoría (inverso):", montosAuditoria);