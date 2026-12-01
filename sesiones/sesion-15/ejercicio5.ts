// Función genérica que exige estrictamente un arreglo tipado (T[])
// y retorna una estructura con la confirmación y el total procesado
function reportarLoteInventario<T>(coleccion: T[]): {
  confirmacion: boolean;
  totalElementos: number;
  mensaje: string;
} {
  const cantidad: number = coleccion.length;

  return {
    confirmacion: true,
    totalElementos: cantidad,
    mensaje: `Operación exitosa: se procesaron ${cantidad} registros en el lote.`
  };
}

// Diferentes lotes en tiendas de conveniencia 
const codigosBarras: string[] = ["741100123456", "741100654321", "741100987654"];
const descripciones: string[] = ["Café instantáneo", "Galletas de vainilla"];
const existencias: boolean[] = [true, false, true, true];
const loteMixto: (string | number | boolean)[] = ["SKU-90", 15, true, "Pasillo 2"];

console.log("Lote códigos de barras:", reportarLoteInventario(codigosBarras));
console.log("Lote descripciones:", reportarLoteInventario(descripciones));
console.log("Lote existencias:", reportarLoteInventario(existencias));
console.log("Lote heterogéneo:", reportarLoteInventario(loteMixto));