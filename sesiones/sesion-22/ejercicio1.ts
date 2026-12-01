// Tupla de dos valores numéricos: [latitud, longitud]
const coordenadasParqueCentral: [number, number] = [13.4833, -88.1833];

console.log("=== LOGÍSTICA EN ORIENTE (SAN MIGUEL) ===");
console.log(`Latitud: ${coordenadasParqueCentral[0]}`);
console.log(`Longitud: ${coordenadasParqueCentral[1]}`);

//  Experimentos con el compilador de TypeScript (comentados para permitir compilación)

// 1. Intento de asignar un tercer valor:
// const errorLongitud: [number, number] = [13.4833, -88.1833, 110];
// Respuesta del compilador: Error TS2322 - El tipo '[number, number, number]' no se puede asignar
// al tipo '[number, number]'. El origen tiene 3 elementos, pero el destino solo permite 2.

// 2. Intento de invertir el orden o incluir un texto:
// const errorTipoOrden: [number, number] = ["13.4833", -88.1833];
// Respuesta del compilador: Error TS2322 - El tipo 'string' no se puede asignar al tipo 'number'
// en la posición 0 de la tupla.