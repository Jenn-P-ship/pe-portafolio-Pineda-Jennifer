interface Paciente {
  identificador: number;
  nombre: string;
  motivoConsulta: string;
}

// Arreglo tipado con cuatro pacientes iniciales
const listaEspera: Paciente[] = [
  { identificador: 101, nombre: "Carlos Mendoza", motivoConsulta: "Control general" },
  { identificador: 102, nombre: "Sofía Hernández", motivoConsulta: "Dolor de garganta" },
  { identificador: 103, nombre: "Luis Ramírez", motivoConsulta: "Revisión de exámenes" },
  { identificador: 104, nombre: "Elena Castro", motivoConsulta: "Presión arterial" }
];

//  Agregar un paciente regular al final mediante .push()
listaEspera.push({
  identificador: 105,
  nombre: "Mario Guzmán",
  motivoConsulta: "Certificado médico"
});

// Agregar un paciente de emergencia al inicio con .unshift()
listaEspera.unshift({
  identificador: 106,
  nombre: "Valeria Torres",
  motivoConsulta: "Emergencia respiratoria"
});

// Llamar al consultorio retirando al primero con .shift()
const pacienteLlamado: Paciente | undefined = listaEspera.shift();
if (pacienteLlamado !== undefined) {
  console.log(`Llamado al consultorio: ${pacienteLlamado.nombre} (${pacienteLlamado.motivoConsulta})`);
} else {
  console.log("No hay pacientes en espera para llamar.");
}

// Cancelación de turno retirando al último con .pop()
const pacienteCancelado: Paciente | undefined = listaEspera.pop();
if (pacienteCancelado !== undefined) {
  console.log(`Turno cancelado (último en fila): ${pacienteCancelado.nombre}`);
} else {
  console.log("No hay turnos para cancelar.");
}

// Insertar paciente de atención preferencial en el índice 1 sin eliminar a nadie (.splice)
listaEspera.splice(1, 0, {
  identificador: 107,
  nombre: "Doña Carmen Rivas",
  motivoConsulta: "Atención preferencial - Adulto mayor"
});

// Retirar al paciente del índice 2 por derivación a otro centro médico (.splice)
const derivados: Paciente[] = listaEspera.splice(2, 1);
if (derivados.length > 0) {
  console.log(`Paciente derivado a otro centro: ${derivados[0].nombre}`);
}

// Obtener los próximos dos pacientes usando .slice() sin modificar la lista original
const proximosDos: Paciente[] = listaEspera.slice(0, 2);

console.log("\n=== PRÓXIMOS DOS PACIENTES (Copia con .slice()) ===");
console.log(proximosDos);

console.log("\n=== COLA COMPLETA ACTUAL (Lista original intacta) ===");
console.log(listaEspera);
console.log(`Total en cola: ${listaEspera.length} pacientes.`);