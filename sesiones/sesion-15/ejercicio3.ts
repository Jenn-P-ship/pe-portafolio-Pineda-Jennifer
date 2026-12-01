// Función genérica identidad<T> que recibe un valor de tipo T y lo devuelve intacto
function identidad<T>(valor: T): T {
  return valor;
}

// Pruebas con tipado explícito
const duiExpl: string = identidad<string>("05487963-2");
const carnetExpl: number = identidad<number>(20260190);
const solvenciaExpl: boolean = identidad<boolean>(true);

console.log("=== Pruebas con tipo explícito ===");
console.log(`DUI: ${duiExpl}`);
console.log(`Carnet: ${carnetExpl}`);
console.log(`Solvencia académica: ${solvenciaExpl}`);

// Pruebas con inferencia automática de tipo por TypeScript
const duiInferido = identidad("04123987-5");
const carnetInferido = identidad(20260415);
const solvenciaInferida = identidad(false);

console.log("\n=== Pruebas con tipo inferido ===");
console.log(`DUI: ${duiInferido}`);
console.log(`Carnet: ${carnetInferido}`);
console.log(`Solvencia académica: ${solvenciaInferida}`);