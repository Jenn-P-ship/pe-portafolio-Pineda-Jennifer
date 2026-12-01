interface Solicitud {
  id: number;
  nombreEstudiante: string;
  problemaReportado: string;
}

// Arreglo tipado con cuatro solicitudes en orden de llegada
const filaSoporte: Solicitud[] = [
  { id: 1, nombreEstudiante: "Ana López", problemaReportado: "Sin conexión a internet" },
  { id: 2, nombreEstudiante: "Jorge Mejía", problemaReportado: "Error al compilar TypeScript" },
  { id: 3, nombreEstudiante: "Daniela Cruz", problemaReportado: "Monitor sin señal" },
  { id: 4, nombreEstudiante: "Pedro Flores", problemaReportado: "Teclado desconfigurado" }
];

//Agregar nueva solicitud al final mediante .push()
filaSoporte.push({
  id: 5,
  nombreEstudiante: "Gabriela Ortiz",
  problemaReportado: "Instalación de Visual Studio Code"
});

// Incorporar solicitud urgente al inicio con .unshift()
filaSoporte.unshift({
  id: 6,
  nombreEstudiante: "Héctor Pineda",
  problemaReportado: "Urgente: bloqueo de equipo durante examen"
});

//  Atender la primera solicitud utilizando .shift()
const solicitudAtendida: Solicitud | undefined = filaSoporte.shift();
if (solicitudAtendida !== undefined) {
  console.log(`Solicitud atendida primero: ${solicitudAtendida.nombreEstudiante} - ${solicitudAtendida.problemaReportado}`);
} else {
  console.log("No hay solicitudes pendientes por atender.");
}

//  Retirar la última solicitud con .pop() porque el estudiante resolvió su problema
const solicitudResuelta: Solicitud | undefined = filaSoporte.pop();
if (solicitudResuelta !== undefined) {
  console.log(`Solicitud retirada (resuelta por el estudiante): ${solicitudResuelta.nombreEstudiante}`);
} else {
  console.log("No hay solicitudes al final de la fila.");
}

//  Insertar solicitud prioritaria en el índice 1 sin eliminar otras (.splice)
filaSoporte.splice(1, 0, {
  id: 7,
  nombreEstudiante: "María José Salgado",
  problemaReportado: "Prioritaria: falla de proyector en laboratorio"
});

//  Retirar solicitud del índice 3 porque será atendida por otro técnico (.splice)
const reasignadas: Solicitud[] = filaSoporte.splice(3, 1);
if (reasignadas.length > 0) {
  console.log(`Solicitud reasignada a otro técnico: ${reasignadas[0].nombreEstudiante}`);
}

//  Obtener mediante .slice() las próximas dos solicitudes sin alterar el arreglo original
const proximasDosSolicitudes: Solicitud[] = filaSoporte.slice(0, 2);

console.log("\n=== PRÓXIMAS DOS SOLICITUDES (Subarreglo con .slice()) ===");
console.log(proximasDosSolicitudes);

console.log("\n=== FILA COMPLETA ACTUAL (Arreglo original conservado) ===");
console.log(filaSoporte);
console.log(`Cantidad de solicitudes en fila: ${filaSoporte.length}`);

/*
  EXPLICACIÓN:
  - Operaciones que modificaron el arreglo original (mutables):
    .push() (agregó al final), .unshift() (agregó al inicio), .shift() (eliminó el primero),
    .pop() (eliminó el último) y .splice() (insertó en índice 1 y eliminó en índice 3).
  - Cómo se comprobó que .slice() conservó el original:
    Al imprimir filaSoporte después de ejecutar filaSoporte.slice(0, 2), se observa
    que la fila mantiene intactos sus elementos y su longitud total, ya que .slice()
    devuelve un nuevo arreglo superficial con los elementos extraídos sin alterar el original.
*/