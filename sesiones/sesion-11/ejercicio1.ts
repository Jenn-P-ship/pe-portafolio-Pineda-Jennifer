// Parámetro obligatorio (nombre) y parámetro opcional (apellido?: string)
function saludarEstudiante(nombre: string, apellido?: string): string {
  if (apellido !== undefined) {
    return `¡Hola, ${nombre} ${apellido}! Bienvenido(a) a la plataforma académica.`;
  } else {
    return `¡Hola, ${nombre}! Bienvenido(a) a la plataforma académica.`;
  }
}

// Pruebas: con apellido y solo con nombre
console.log(saludarEstudiante("Jennifer", "Pineda"));
console.log(saludarEstudiante("Carlos"));