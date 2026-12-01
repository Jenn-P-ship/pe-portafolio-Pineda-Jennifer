// Función que recibe el nombre y retorna el saludo formateado
function crearSaludoPersonalizado(nombre: string): string {
  return `Hola, ${nombre}. ¡Te damos una cordial bienvenida a la Universidad de Oriente!`;
}

// Guardar los valores retornados en variables antes de imprimirlos
const saludoEstudiante1: string = crearSaludoPersonalizado("Jennifer Pineda");
const saludoEstudiante2: string = crearSaludoPersonalizado("Mateo Sánchez");

console.log(saludoEstudiante1);
console.log(saludoEstudiante2);