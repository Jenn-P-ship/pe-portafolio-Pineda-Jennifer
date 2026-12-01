// Carrera asignada por defecto: Ingeniería en Desarrollo de Software
function registrarEstudiante(
  nombre: string,
  carrera: string = "Ingeniería en Desarrollo de Software"
): void {
  console.log(`Nuevo ingreso registrado -> Nombre: ${nombre} | Carrera: ${carrera}`);
}

// Pruebas de carrera por defecto y carrera diferente
registrarEstudiante("Andrea Morales");
registrarEstudiante("Diego Martínez", "Arquitectura");