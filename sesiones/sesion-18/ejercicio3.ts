
function fibonacci(posicion: number): number {
  // Validación para evitar posiciones negativas
  if (posicion < 0) {
    console.log("Error: La posición en la secuencia no puede ser negativa.");
    return -1;
  }

  // Casos base correspondientes a las primeras dos posiciones
  if (posicion === 0) {
    return 0;
  }
  if (posicion === 1) {
    return 1;
  }

  // Paso recursivo: suma de los dos términos anteriores
  return fibonacci(posicion - 1) + fibonacci(posicion - 2);
}

// Cantidad pequeña de términos a mostrar
const cantidadTerminos: number = 8;

console.log(`Primeros ${cantidadTerminos} términos de la sucesión de Fibonacci:`);
for (let i: number = 0; i < cantidadTerminos; i++) {
  console.log(`Posición ${i}: ${fibonacci(i)}`);
}

// Comprobación específica de la posición 4 y validación negativa
console.log(`\nValor en la posición 4: ${fibonacci(4)}`);
fibonacci(-1);