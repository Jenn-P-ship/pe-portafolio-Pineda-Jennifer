console.log("=== 1. PROBLEMA CON ARREGLO DE TIPO UNIÓN (string | number)[] ===");

// Un arreglo con unión de tipos no controla la longitud ni el orden de las posiciones
let respuestaInsegura: (string | number)[] = [200, "OK"];

// Mutación no deseada 1: invertir el orden de los tipos sigue siendo válido para el arreglo
respuestaInsegura = ["OK", 200];

// Mutación no deseada 2: agregar elementos arbitrarios rompe el contrato de 2 posiciones
respuestaInsegura.push("Error extra");
respuestaInsegura.push(500);

console.log("Estado corrupto permitido por el arreglo:", respuestaInsegura);

console.log("\n=== 2. SOLUCIÓN CON TUPLA ESTRICTA ===");

let respuestaBlindada: readonly [number, string] = [200, "OK"];

// Las siguientes mutaciones ahora son bloqueadas antes de compilar:
// respuestaBlindada = ["OK", 200];        // Error TS2322: 'string' no es asignable a 'number' en índice 0.
// respuestaBlindada.push("Error extra");  // Error TS2339: La propiedad 'push' no existe en 'readonly [number, string]'.

console.log(`Respuesta válida blindada -> Código: ${respuestaBlindada[0]} | Mensaje: ${respuestaBlindada[1]}`);