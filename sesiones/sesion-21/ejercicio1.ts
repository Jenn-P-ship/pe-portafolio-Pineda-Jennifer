/*
  PREDICCIÓN ANTES DE EJECUTAR:
  - En calificaciones: el arreglo completo mostrará los 5 números, la tercera
    calificación mostrará 9.2 (índice 2) y la cantidad almacenada será 5.
  - En equipo de trabajo: el primero será "Jennifer" (índice 0), el último
    mediante length será "Sofía" (índice 3) y la cantidad de integrantes será 4.
*/

// Calificaciones 
const calificaciones: number[] = [8.5, 7.8, 9.2, 10, 8.9];

console.log("=== CALIFICACIONES ===");
console.log("Arreglo completo:", calificaciones);
console.log(`Tercera calificación (índice 2): ${calificaciones[2]}`);
console.log(`Cantidad almacenada: ${calificaciones.length}`);

//  Equipo de trabajo 
const equipoTrabajo: string[] = ["Jennifer", "Valeria", "Daniela", "Sofía"];

console.log("\n=== EQUIPO DE TRABAJO ===");
console.log(`Primer integrante: ${equipoTrabajo[0]}`);
console.log(`Último integrante (usando length): ${equipoTrabajo[equipoTrabajo.length - 1]}`);
console.log(`Cantidad de integrantes: ${equipoTrabajo.length}`);

/*
  PREGUNTA DE ANÁLISIS:
  La tercera posición utiliza el índice 2 porque en TypeScript los arreglos utilizan indexación basada en cero.
  Es decir:
  - primer posición -> índice 0
  - segunda posición -> índice 1
  - tercera posición -> índice 2
*/