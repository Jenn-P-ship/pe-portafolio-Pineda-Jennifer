/*
  PREDICCIÓN ANTES DE EJECUTAR:
  La variable original precioProducto no va a cambiar su valor; seguirá siendo 15
  después de llamar a la función duplicarPrecio.
*/

function duplicarPrecio(precio: number): number {
  precio = precio * 2;
  return precio;
}

let precioProducto: number = 15;

console.log(`Precio original antes de llamar a la función: $${precioProducto}`);

const resultadoFuncion: number = duplicarPrecio(precioProducto);
console.log(`Valor calculado dentro de la función: $${resultadoFuncion}`);

console.log(`Precio original después de llamar a la función: $${precioProducto}`);

/*
  El precio original no cambió porque los tipos primitivos en TypeScript (como number,
  string y boolean) se pasan por valor. Al llamar a duplicarPrecio(precioProducto),
  se envía una copia independiente del número 15 al parámetro precio. Cualquier
  modificación ocurrida dentro de la función afecta únicamente a esa copia local
  y deja intacta a la variable original.
*/