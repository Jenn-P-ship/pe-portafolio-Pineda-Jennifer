// 1. Representación de las solicitudes mediante interfaz y arreglo tipado
interface SolicitudPrestamo {
  id: number;
  estudiante: string;
  libro: string;
  categoria: string;
}

const solicitudesPendientes: SolicitudPrestamo[] = [
  { id: 1, estudiante: "Jennifer Guevara", libro: "Código Limpio", categoria: "Tecnología" },
  { id: 2, estudiante: "Carlos Mendoza", libro: "Cien años de soledad", categoria: "Literatura" },
  { id: 3, estudiante: "Valeria Gómez", libro: "Estructuras de Datos en TypeScript", categoria: "Tecnología" }
];

console.log("=== 1. SOLICITUDES INICIALES ===");
console.log(solicitudesPendientes);

// 2. Registro y atención de solicitudes
console.log("\n=== 2. REGISTRO Y ATENCIÓN DE SOLICITUDES ===");

// Agregar una nueva solicitud al final (.push)
solicitudesPendientes.push({
  id: 4,
  estudiante: "Luis Martínez",
  libro: "Cálculo de una variable",
  categoria: "Matemáticas"
});

// Incorporar al inicio una solicitud prioritaria (.unshift)
solicitudesPendientes.unshift({
  id: 5,
  estudiante: "Sofía Hernández",
  libro: "Redes de Computadoras",
  categoria: "Tecnología"
});

console.log("Orden de la lista antes de atender:");
console.log(solicitudesPendientes);

// Retirar la primera solicitud con .shift() y guardar el resultado
const prestamoAtendido: SolicitudPrestamo | undefined = solicitudesPendientes.shift();

if (prestamoAtendido !== undefined) {
  console.log(
    `Solicitud atendida -> Estudiante: ${prestamoAtendido.estudiante} | Libro: "${prestamoAtendido.libro}"`
  );
} else {
  console.log("No hay solicitudes pendientes en la lista de espera.");
}

// 3. Consulta de solicitudes pendientes
console.log("\n=== 3. CONSULTA DE SOLICITUDES PENDIENTES ===");

// Buscar con .find() — Prueba 1: identificador existente (ID 3)
const solicitudExistente: SolicitudPrestamo | undefined = solicitudesPendientes.find(
  (solicitud: SolicitudPrestamo): boolean => solicitud.id === 3
);

if (solicitudExistente !== undefined) {
  console.log(
    `Solicitud encontrada (ID ${solicitudExistente.id}): Estudiante ${solicitudExistente.estudiante}, Libro "${solicitudExistente.libro}" (${solicitudExistente.categoria})`
  );
} else {
  console.log("No se encontró ninguna solicitud pendiente con el ID 3.");
}

// Buscar con .find() — Prueba 2: identificador inexistente (ID 99)
const solicitudInexistente: SolicitudPrestamo | undefined = solicitudesPendientes.find(
  (solicitud: SolicitudPrestamo): boolean => solicitud.id === 99
);

if (solicitudInexistente !== undefined) {
  console.log(
    `Solicitud encontrada (ID ${solicitudInexistente.id}): Estudiante ${solicitudInexistente.estudiante}, Libro "${solicitudInexistente.libro}"`
  );
} else {
  console.log("No se encontró ninguna solicitud pendiente con el ID 99.");
}

// Guardar cantidad antes del filtro y filtrar por categoría "Tecnología"
const cantidadAntesFiltro: number = solicitudesPendientes.length;
const solicitudesTecnologia: SolicitudPrestamo[] = solicitudesPendientes.filter(
  (solicitud: SolicitudPrestamo): boolean => solicitud.categoria === "Tecnología"
);

console.log("\nSolicitudes pendientes de la categoría 'Tecnología':");
console.log(solicitudesTecnologia);

// 4. Comprobación de resultados
console.log("\n=== 4. COMPROBACIÓN DE RESULTADOS ===");
const cantidadDespuesFiltro: number = solicitudesPendientes.length;

console.log("Arreglo final de solicitudes pendientes:");
console.log(solicitudesPendientes);
console.log(`Cantidad de solicitudes pendientes (length): ${cantidadDespuesFiltro}`);
console.log(
  `Comparación -> Cantidad antes del filtro: ${cantidadAntesFiltro} | Cantidad después del filtro: ${cantidadDespuesFiltro}`
);

/*
  EXPLICACIÓN:
  El filtro NO retiró ninguna solicitud del arreglo original. Tanto antes como
  después de ejecutar .filter(), solicitudesPendientes mantiene exactamente 4 elementos.
  Esto se debe a que .filter() es un método no mutable que recorre el arreglo original
  y devuelve un nuevo arreglo independiente con los elementos que cumplen la condición,
  dejando intacta la lista de espera original.
*/