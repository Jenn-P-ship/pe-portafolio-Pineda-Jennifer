function conservaDatoAny(dato: any): any {
  return dato;
}

function conservaDatoGenerico<T>(dato: T): T {
  return dato;
}

// Llamadas con string, number y boolean
const textoAny = conservaDatoAny("UNIVO");
const numeroAny = conservaDatoAny(2026);
const booleanoAny = conservaDatoAny(true);

const textoGen = conservaDatoGenerico("UNIVO");
const numeroGen = conservaDatoGenerico(2026);
const booleanoGen = conservaDatoGenerico(true);

//  Intentos de operaciones que NO corresponden al tipo recibido 

// Con any: TypeScript no marca error al escribir el código, aunque fallará al ejecutarse:
// console.log(numeroAny.toUpperCase()); // Error en tiempo de ejecución: numeroAny.toUpperCase is not a function
// console.log(booleanoAny.toFixed(2));  // Error en tiempo de ejecución: booleanoAny.toFixed is not a function

// Con genérico <T>: TypeScript detecta el error inmediatamente antes de compilar:
// console.log(numeroGen.toUpperCase()); // Error de compilación: La propiedad 'toUpperCase' no existe en el tipo 'number'.
// console.log(booleanoGen.toFixed(2));  // Error de compilación: La propiedad 'toFixed' no existe en el tipo 'boolean'.

console.log("Valores con any:", textoAny, numeroAny, booleanoAny);
console.log("Valores con genérico:", textoGen, numeroGen, booleanoGen);