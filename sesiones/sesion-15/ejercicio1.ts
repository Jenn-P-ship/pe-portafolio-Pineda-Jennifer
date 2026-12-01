// Función genérica que recibe un arreglo de tipo T[] y retorna el primer elemento
// incluí | undefined por seguridad en caso de recibir una cola vacía
function obtenerPrimerElemento<T>(cola: T[]): T | undefined {
  if (cola.length === 0) {
    return undefined;
  }
  return cola[0];
}

// Listas de atención en Banco Agrícola San Miguel
const nombresEnEspera: string[] = ["Ana Martínez", "José Rivera", "Lucía Hernández"];
const ticketsCorrelativos: number[] = [101, 102, 103];

const primerUsuario = obtenerPrimerElemento(nombresEnEspera);
const primerTicket = obtenerPrimerElemento(ticketsCorrelativos);

if (primerUsuario !== undefined) {
  // TypeScript reconoce que primerUsuario es string y permite métodos de texto
  console.log(`Siguiente cliente en ventanilla: ${primerUsuario.toUpperCase()}`);
}

if (primerTicket !== undefined) {
  // TypeScript reconoce que primerTicket es number y permite operaciones aritméticas
  console.log(`Ticket atendido: #${primerTicket} (Siguiente será #${primerTicket + 1})`);
}