// Parámetro normal obligatorio seguido de un parámetro rest para los teléfonos
function registrarTelefonos(nombreEstudiante: string, ...telefonos: string[]): void {
  console.log(`\nEstudiante: ${nombreEstudiante}`);
  console.log("Números telefónicos registrados:");

  if (telefonos.length === 0) {
    console.log("  No se proporcionaron números telefónicos.");
    return;
  }

  for (let i: number = 0; i < telefonos.length; i++) {
    console.log(`  ${i + 1}. ${telefonos[i]}`);
  }
}

// Pruebas con uno, dos y tres números telefónicos
registrarTelefonos("Jennifer Guevara", "7845-1230");
registrarTelefonos("Carlos Mendoza", "7120-4589", "2661-3344");
registrarTelefonos("Valeria Gómez", "7900-1122", "6012-9988", "2660-7755");