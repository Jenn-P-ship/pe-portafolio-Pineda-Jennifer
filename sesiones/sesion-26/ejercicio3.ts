const calificacionesParcial: number[] = [8.5, 9.2, 7.0, 10.0, 6.8];

console.log("=== REPORTE DE CALIFICACIONES ===");

// Uso de forEach() para recorrer cada nota y darle formato uniforme
calificacionesParcial.forEach((nota: number, indice: number): void => {
  console.log(`Evaluación #${indice + 1} -> Calificación obtenida: ${nota.toFixed(2)} pts.`);
});