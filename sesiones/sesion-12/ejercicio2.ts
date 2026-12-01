/*
  DECISIÓN DOCUMENTADA:
  Si la función no recibe ninguna nota (notas.length === 0), retornará 0.
  De esta manera se evita realizar la operación 0 / 0, la cual produciría NaN
  (Not a Number) en TypeScript/JavaScript.
*/
function calcularPromedioNotas(...notas: number[]): number {
  if (notas.length === 0) {
    return 0;
  }

  let suma: number = 0;

  for (let i: number = 0; i < notas.length; i++) {
    suma += notas[i];
  }

  const promedio: number = suma / notas.length;
  return promedio;
}

// Pruebas con diferentes cantidades de notas y sin notas
console.log(`Promedio grupo A (3 notas): ${calcularPromedioNotas(8.0, 9.0, 7.0).toFixed(2)}`);
console.log(`Promedio grupo B (4 notas): ${calcularPromedioNotas(9.5, 8.5, 10, 8.0).toFixed(2)}`);
console.log(`Promedio sin evaluaciones registradas: ${calcularPromedioNotas().toFixed(2)}`);