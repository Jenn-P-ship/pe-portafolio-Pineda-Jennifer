// Función que recibe un arreglo como único parámetro
function sumarConArreglo(numeros: number[]): number {
  let suma: number = 0;
  for (let i: number = 0; i < numeros.length; i++) {
    suma += numeros[i];
  }
  return suma;
}

//  Función que recibe los números mediante un parámetro rest
function sumarConRest(...numeros: number[]): number {
  let suma: number = 0;
  for (let i: number = 0; i < numeros.length; i++) {
    suma += numeros[i];
  }
  return suma;
}

/*
  COMPARACIÓN EN LA FORMA DE INVOCACIÓN:
  - sumarConArreglo exige corchetes [10, 20, 30, 40] porque espera recibir
    un único argumento donde su unico tipo de dato sea un arreglo (number[]).
  - sumarConRest se llama con argumentos separados por comas (10, 20, 30, 40)
    porque el parámetro rest (...numeros) recoge automáticamente todos los
    argumentos individuales que se le pasen y los agrupa dentro de un arreglo interno.
*/
const resultadoArreglo: number = sumarConArreglo([10, 20, 30, 40]);
const resultadoRest: number = sumarConRest(10, 20, 30, 40);

console.log(`Resultado con arreglo directo: ${resultadoArreglo}`);
console.log(`Resultado con parámetros rest: ${resultadoRest}`);

/*
  USO DEL OPERADOR DE PROPAGACIÓN (SPREAD OPERATOR ...):
  Si ya tenemos un arreglo creado, no podemos pasarlo directamente como
  sumarConRest(valoresExistentes) porque TypeScript esperaría números sueltos.
  entonces cuando anteponemos tres puntos (...valoresExistentes), el operador de propagación
  "desempaqueta" cada elemento del arreglo y los envía como argumentos separados.
*/
const valoresExistentes: number[] = [10, 20, 30, 40];
const resultadoConSpread: number = sumarConRest(...valoresExistentes);

console.log(`Resultado enviando un arreglo con propagación (...): ${resultadoConSpread}`);