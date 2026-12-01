/*
  SEGUIMIENTO Y PREDICCIÓN PARA N = 5:
  Predicción: Al finalizar 5 días habrá ahorrado $15 (1 + 2 + 3 + 4 + 5).

  Llamadas recursivas:
  calcularAhorro(5) = 5 + calcularAhorro(4)
  calcularAhorro(4) = 4 + calcularAhorro(3)
  calcularAhorro(3) = 3 + calcularAhorro(2)
  calcularAhorro(2) = 2 + calcularAhorro(1)
  calcularAhorro(1) = 1 + calcularAhorro(0)
  calcularAhorro(0) = 0  <-- Caso base (0 días = $0 ahorrados)

  Retorno acumulado: 0 + 1 + 2 + 3 + 4 + 5 = 15
*/

function calcularAhorro(dias: number): number {
  // Validación para evitar cantidades negativas
  if (dias < 0) {
    console.log("Error: La cantidad de días no puede ser negativa.");
    return -1;
  }

  // Caso base: si transcurren 0 días, el ahorro es $0
  if (dias === 0) {
    return 0;
  }

  // Paso recursivo: suma el ahorro del día actual y reduce los días en 1
  return dias + calcularAhorro(dias - 1);
}

// Pruebas del reto de ahorro
const ahorro5Dias: number = calcularAhorro(5);
if (ahorro5Dias !== -1) {
  console.log(`Ahorro acumulado en 5 días: $${ahorro5Dias.toFixed(2)}`);
}

const ahorro0Dias: number = calcularAhorro(0);
if (ahorro0Dias !== -1) {
  console.log(`Ahorro acumulado en 0 días: $${ahorro0Dias.toFixed(2)}`);
}

calcularAhorro(-2);