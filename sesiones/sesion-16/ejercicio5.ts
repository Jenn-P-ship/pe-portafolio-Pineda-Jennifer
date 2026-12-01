// Alternativa A: Modifica directamente el arreglo recibido (produce efecto secundario)
function aumentarPreciosDirecto(listaPrecios: number[]): void {
  for (let i: number = 0; i < listaPrecios.length; i++) {
    listaPrecios[i] = listaPrecios[i] + 0.25;
  }
}

/*
  MECANISMO INVESTIGADO PARA COPIAR EL ARREGLO:
  uso el operador de propagación ([...listaPrecios]), totalmente compatible con
  TypeScript, el cual crea un nuevo arreglo en memoria copiando cada elemento primitivo
  del arreglo original sin mantener la misma referencia.
*/

// Alternativa B: Crea una copia antes de modificar y conserva intacto el arreglo original
function aumentarPreciosSeguro(listaPrecios: number[]): number[] {
  const copiaPrecios: number[] = [...listaPrecios];

  for (let i: number = 0; i < copiaPrecios.length; i++) {
    copiaPrecios[i] = copiaPrecios[i] + 0.25;
  }

  return copiaPrecios;
}

// --- Pruebas de las dos alternativas ---
const preciosOriginalesA: number[] = [1.50, 2.75, 4.00];
console.log("=== PRUEBA ALTERNATIVA A (Con efecto secundario) ===");
console.log("Antes:", preciosOriginalesA);
aumentarPreciosDirecto(preciosOriginalesA);
console.log("Después (original alterado):", preciosOriginalesA);

const preciosOriginalesB: number[] = [1.50, 2.75, 4.00];
console.log("\n=== PRUEBA ALTERNATIVA B (Función segura / pura) ===");
console.log("Antes:", preciosOriginalesB);
const nuevosPrecios: number[] = aumentarPreciosSeguro(preciosOriginalesB);
console.log("Después (original intacto):", preciosOriginalesB);
console.log("Nuevo arreglo retornado:", nuevosPrecios);