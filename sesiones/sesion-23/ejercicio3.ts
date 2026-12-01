interface Taller {
  id: number;
  nombre: string;
  costo: number;
  cuposDisponibles: number;
}

interface Inscripcion {
  tallerId: number;
  cantidadParticipantes: number;
}

// Catálogo con cuatro talleres (incluyendo uno sin cupos)
const talleres: Taller[] = [
  { id: 1, nombre: "Introducción a TypeScript", costo: 15.00, cuposDisponibles: 12 },
  { id: 2, nombre: "Diseño de Interfaces Web", costo: 20.00, cuposDisponibles: 0 },
  { id: 3, nombre: "Fundamentos de Redes", costo: 18.00, cuposDisponibles: 8 },
  { id: 4, nombre: "Seguridad Informática Básica", costo: 25.00, cuposDisponibles: 10 }
];

// Agregar un nuevo taller mediante .push()
talleres.push({
  id: 5,
  nombre: "Control de Versiones con Git",
  costo: 10.00,
  cuposDisponibles: 15
});

// Filtrar únicamente los talleres con cupos disponibles usando .filter()
const talleresConCupo: Taller[] = talleres.filter(
  (taller: Taller): boolean => taller.cuposDisponibles > 0
);
console.log("=== TALLERES CON CUPOS DISPONIBLES ===");
talleresConCupo.forEach((t: Taller): void => {
  console.log(`- [${t.id}] ${t.nombre} | Costo: $${t.costo.toFixed(2)} | Cupos: ${t.cuposDisponibles}`);
});

// Buscar taller por identificador con .find()
function buscarTallerPorId(id: number): Taller | undefined {
  return talleres.find((taller: Taller): boolean => taller.id === id);
}

// Simular inscripción a dos talleres (sin superar cupos disponibles)
const inscripciones: Inscripcion[] = [
  { tallerId: 1, cantidadParticipantes: 3 },
  { tallerId: 5, cantidadParticipantes: 4 }
];

interface ResumenInscripcion {
  nombreTaller: string;
  cantidadParticipantes: number;
  subtotal: number;
}

// Generar resumen usando .map() verificando que el taller exista
const resumenInscripciones: ResumenInscripcion[] = inscripciones.map(
  (insc: Inscripcion): ResumenInscripcion => {
    const taller: Taller | undefined = buscarTallerPorId(insc.tallerId);

    if (taller === undefined) {
      return {
        nombreTaller: `Taller no encontrado (ID ${insc.tallerId})`,
        cantidadParticipantes: insc.cantidadParticipantes,
        subtotal: 0
      };
    }

    return {
      nombreTaller: taller.nombre,
      cantidadParticipantes: insc.cantidadParticipantes,
      subtotal: taller.costo * insc.cantidadParticipantes
    };
  }
);

// Calcular total en dólares mediante .reduce()
const totalInscripciones: number = resumenInscripciones.reduce(
  (total: number, item: ResumenInscripcion): number => total + item.subtotal,
  0
);

// Actualizar cupos disponibles utilizando .forEach()
inscripciones.forEach((insc: Inscripcion): void => {
  const taller: Taller | undefined = buscarTallerPorId(insc.tallerId);
  if (taller !== undefined && taller.cuposDisponibles >= insc.cantidadParticipantes) {
    taller.cuposDisponibles -= insc.cantidadParticipantes;
  }
});

// Mostrar resumen, total y cupos restantes
console.log("\n=== RESUMEN DE INSCRIPCIONES ===");
resumenInscripciones.forEach((r: ResumenInscripcion): void => {
  console.log(`${r.nombreTaller} (${r.cantidadParticipantes} participantes) -> Subtotal: $${r.subtotal.toFixed(2)}`);
});
console.log(`TOTAL EN DÓLARES: $${totalInscripciones.toFixed(2)}`);

console.log("\n=== CUPOS RESTANTES POR TALLER ===");
talleres.forEach((t: Taller): void => {
  console.log(`- ${t.nombre}: ${t.cuposDisponibles} cupos restantes`);
});