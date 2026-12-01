/*
  PREDICCIÓN ANTES DE EJECUTAR:
  El arreglo presentes tendrá CUATRO (4) elementos después de ejecutar la función.
*/

const presentes: string[] = ["Ana", "Carlos", "Mario"];

function registrarAsistencia(listaEstudiantes: string[], nombreNuevo: string): void {
  listaEstudiantes.push(nombreNuevo);
}

console.log("Arreglo antes de ejecutar la función:", presentes);
console.log(`Cantidad de elementos antes: ${presentes.length}`);

registrarAsistencia(presentes, "Lucía");

console.log("\nArreglo después de ejecutar la función:", presentes);
console.log(`Cantidad de elementos después: ${presentes.length}`);

/*
  COMPARACIÓN CON EL EJERCICIO ANTERIOR:
  El comportamiento no es igual al del Ejercicio 1. Mientras que los números se pasan
  por valor (copia), los arreglos son objetos y se pasan por referencia el parámetro
  listaEstudiantes apunta exactamente a la misma dirección de memoria que presentes.
  Por eso, al usar .push() dentro de la función, se modifica directamente el arreglo original.
*/