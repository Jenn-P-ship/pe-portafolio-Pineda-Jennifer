/*
  SEGUIMIENTO MANUAL EN PAPEL PARA factorial(4):
  factorial(4) = 4 * factorial(3)
  factorial(3) = 3 * factorial(2)
  factorial(2) = 2 * factorial(1)
  factorial(1) = 1  <-- Caso base alcanzado

  Resolución al regresar las llamadas:
  factorial(1) -> 1
  factorial(2) -> 2 * 1 = 2
  factorial(3) -> 3 * 2 = 6
  factorial(4) -> 4 * 6 = 24 maneras diferentes
*/

function calcularFactorial(paquetes: number): number {
  // Validación para rechazar números negativos
  if (paquetes < 0) {
    console.log("Error: No se puede calcular el factorial de un número negativo.");
    return -1;
  }

  // Caso base: 0! = 1 y 1! = 1
  if (paquetes === 0 || paquetes === 1) {
    return 1;
  }

  // Paso recursivo: reduce el número en 1 en cada llamada
  return paquetes * calcularFactorial(paquetes - 1);
}

// Pruebas con valores válidos y un valor negativo
const formas4Paquetes: number = calcularFactorial(4);
if (formas4Paquetes !== -1) {
  console.log(`Con 4 paquetes existen ${formas4Paquetes} maneras diferentes de organizarlos.`);
}

const formas5Paquetes: number = calcularFactorial(5);
if (formas5Paquetes !== -1) {
  console.log(`Con 5 paquetes existen ${formas5Paquetes} maneras diferentes de organizarlos.`);
}

calcularFactorial(-3);