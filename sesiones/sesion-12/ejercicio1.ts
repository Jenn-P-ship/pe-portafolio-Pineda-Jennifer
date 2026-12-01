// Función con parámetro rest tipado para recibir cualquier cantidad de calificaciones
function calcularTotalCalificaciones(...calificaciones: number[]): number {
  let sumaTotal: number = 0;

  for (let i: number = 0; i < calificaciones.length; i++) {
    sumaTotal += calificaciones[i];
  }

  return sumaTotal;
}

// Tres pruebas con diferente cantidad de argumentos
const totalEstudiante1: number = calcularTotalCalificaciones(8.5, 9.0);
const totalEstudiante2: number = calcularTotalCalificaciones(7.0, 8.0, 6.5, 9.5);
const totalEstudiante3: number = calcularTotalCalificaciones(10, 9.2, 8.8, 7.5, 9.0);

console.log(`Total de puntos (2 actividades): ${totalEstudiante1}`);
console.log(`Total de puntos (4 actividades): ${totalEstudiante2}`);
console.log(`Total de puntos (5 actividades): ${totalEstudiante3}`);