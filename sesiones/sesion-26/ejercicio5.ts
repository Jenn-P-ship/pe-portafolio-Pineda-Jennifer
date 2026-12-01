const ventasCafeteria: number[] = [1.50, 2.75, 0.85, 3.25, 4.50, 1.25];
let totalRecaudado: number = 0;

for (const importe of ventasCafeteria) {
  totalRecaudado += importe;
}

console.log("=== CIERRE DE CAJA - CAFETERÍA UNIVERSITARIA ===");
console.log(`Cantidad de ventas registradas: ${ventasCafeteria.length}`);
console.log(`Total recaudado: $${totalRecaudado.toFixed(2)}`);