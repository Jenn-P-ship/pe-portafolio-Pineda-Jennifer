// Asistencia semanal 
// Representación de lunes (índice 0) a viernes (índice 4)
const asistenciaSemanal: boolean[] = [true, true, false, true, true];

console.log("=== ASISTENCIA SEMANAL ===");
console.log("Registro completo (Lunes a Viernes):", asistenciaSemanal);
console.log(`Asistencia Lunes (índice 0): ${asistenciaSemanal[0]}`);
console.log(`Asistencia Miércoles (índice 2): ${asistenciaSemanal[2]}`);
console.log(`Asistencia Viernes (índice 4): ${asistenciaSemanal[4]}`);
console.log(`Cantidad de días registrados: ${asistenciaSemanal.length}`);

// Dos formas de declarar 
const municipiosForma1: string[] = ["San Miguel", "Chinameca", "El Tránsito"];
const municipiosForma2: Array<string> = ["San Miguel", "Chinameca", "El Tránsito"];

console.log("\n=== DOS FORMAS DE DECLARAR ===");
console.log(`Segundo municipio (sintaxis string[]): ${municipiosForma1[1]}`);
console.log(`Segundo municipio (sintaxis Array<string>): ${municipiosForma2[1]}`);

/*
  COMPARACIÓN DE LEGIBILIDAD:
  La sintaxis string[] resulta más limpia, corta y fácil de leer en el día a día
  porque indica directamente el tipo de dato seguido de corchetes, evitando añadir
  símbolos adicionales (< >) que pueden recargar la vista cuando se declaran múltiples variables.
*/