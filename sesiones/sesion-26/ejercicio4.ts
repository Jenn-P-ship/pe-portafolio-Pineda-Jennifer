const registroNotas: number[] = [5.5, 7.2, 8.0, 4.8, 6.0, 9.4, 5.9, 7.8];
const notaMinimaAprobacion: number = 6.0;
let estudiantesAprobados: number = 0;

// elegi for...of porque solo interesa evaluar el valor de cada nota sin necesitar su índice
for (const nota of registroNotas) {
  if (nota >= notaMinimaAprobacion) {
    estudiantesAprobados++;
  }
}

console.log("=== RESULTADO DE APROBACIÓN ===");
console.log(`Nota mínima requerida: ${notaMinimaAprobacion.toFixed(1)}`);
console.log(`Total de estudiantes evaluados: ${registroNotas.length}`);
console.log(`Estudiantes que alcanzaron la nota de aprobación: ${estudiantesAprobados}`);