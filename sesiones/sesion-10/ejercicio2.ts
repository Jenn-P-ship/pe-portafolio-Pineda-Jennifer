// Función flecha esta recibe un número y retorna un booleano
const esNumeroPar = (numero: number): boolean => {
  return numero % 2 === 0;
};

// Función auxiliar simple para imprimir el resultado de cada número evaluado
function verificarEquipo(numeroLista: number): void {
  if (esNumeroPar(numeroLista)) {
    console.log(`El número de lista ${numeroLista} es PAR (Equipo A).`);
  } else {
    console.log(`El número de lista ${numeroLista} es IMPAR (Equipo B).`);
  }
}

// aca pruebo con diferentes números
verificarEquipo(4);
verificarEquipo(15);
verificarEquipo(22);
verificarEquipo(31);