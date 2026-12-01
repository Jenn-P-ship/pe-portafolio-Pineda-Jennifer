// Tupla inmutable con estructura fija: [nombre_completo, edad]
const registroEstudiante: readonly [string, number] = [
  "Jennifer Rebeca Pineda",
  19
];

// Intento de mutación bloqueado por 'readonly':
// registroEstudiante[1] = 20; // Error TS2540: No se puede asignar a '1' porque es una propiedad de solo lectura.

// Extracción de valores por su posición exacta
const nombreCompleto: string = registroEstudiante[0];
const edadEstudiante: number = registroEstudiante[1];

console.log("=== VENTANILLA DE REGISTRO ACADÉMICO - UNIVO ===");
console.log(`Estudiante matriculado(a): ${nombreCompleto} | Edad registrada: ${edadEstudiante} años.`);