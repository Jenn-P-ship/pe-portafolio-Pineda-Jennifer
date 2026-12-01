//  Actualización de precios 
const preciosEscolares: number[] = [1.25, 3.50, 0.75, 5.00];

console.log("=== ACTUALIZACIÓN DE PRECIOS ===");
console.log("Arreglo original:", preciosEscolares);

// Corregimos el segundo precio que se encuentra en el índice 1

console.log("Arreglo actualizado:", preciosEscolares);

//  Acceso fuera de rango 
const departamentos: string[] = ["San Miguel", "La Unión", "Morazán"];

console.log("\n=== ACCESO FUERA DE RANGO ===");
/*
  ANÁLISIS:
  Al consultar departamentos[3], TypeScript/JavaScript devuelve undefined porque
  el índice 3 está fuera del rango válido del arreglo osea que no existe un cuarto elemento.
*/
console.log("Consulta fuera de rango departamentos[3]:", departamentos[3]);

// Acceso corregido utilizando length para obtener el último elemento
const ultimoDepartamento: string = departamentos[departamentos.length - 1];
console.log(`Último elemento corregido: ${ultimoDepartamento}`);

/*
  JUSTIFICACIÓN:
  - Cantidad de elementos que contiene el arreglo: 3 elementos.
  - Índices válidos: 0 ("San Miguel"), 1 ("La Unión") y 2 ("Morazán").
    Siempre van desde 0 hasta (length - 1).
*/