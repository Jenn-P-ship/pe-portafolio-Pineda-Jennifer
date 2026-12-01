function contarCaracteres(cadena: string): number {
  // Caso base: si la cadena está vacía, tiene 0 caracteres
  if (cadena === "") {
    return 0;
  }

  // Suma 1 por el primer carácter y envía el resto de la cadena (desde el índice 1)
  return 1 + contarCaracteres(cadena.slice(1));
}

// Prueba 
const codigoBiblioteca: string = "UNIVO2026";
const totalCaracteres: number = contarCaracteres(codigoBiblioteca);

console.log(`Código evaluado: "${codigoBiblioteca}"`);
console.log(`Cantidad de caracteres encontrados: ${totalCaracteres}`);

// Prueba adicional con cadena vacía
console.log(`Cantidad en cadena vacía "": ${contarCaracteres("")}`);

/*
  EXPLICACIÓN DEL PROCESO:
  1. ¿Qué parte de la cadena se envía a la siguiente llamada?
     Mediante cadena.slice(1), se envía una subcadena que excluye el primer carácter
     (posición 0) y conserva todos los caracteres restantes desde la posición 1 hasta el final.
  2. ¿Por qué termina el proceso?
     Porque en cada llamada recursiva la cadena se reduce en exactamente un carácter.
     Al avanzar las llamadas, la cadena se acorta progresivamente hasta quedar vacía (""),
     momento en el que se cumple el caso base (cadena === ""), retorna 0 y detiene
     las llamadas recursivas.
*/