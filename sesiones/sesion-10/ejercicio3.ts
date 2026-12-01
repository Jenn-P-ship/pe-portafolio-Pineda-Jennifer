// Función reutilizable que reemplaza el bloque de saludo repetido
function mostrarSaludoEvento(nombreParticipante: string): void {
  console.log("==============================================");
  console.log("   BIENVENIDA AL EVENTO UNIVERSITARIO UNIVO   ");
  console.log("==============================================");
  console.log(`Participante: ${nombreParticipante}`);
  console.log("¡Muchas gracias por asistir y acompañarnos hoy!\n");
}

// Tres llamadas con nombres diferentes
mostrarSaludoEvento("Valeria Sofía Gómez");
mostrarSaludoEvento("Diego Alejandro Morales");
mostrarSaludoEvento("Fernanda Lizeth Castro");