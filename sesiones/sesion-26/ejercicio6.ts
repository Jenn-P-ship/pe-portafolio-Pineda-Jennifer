const librosBiblioteca: string[] = [
  "Código Limpio",
  "Estructuras de Datos en TypeScript",
  "Fundamentos de Programación",
  "Redes de Computadoras"
];

// Resolución con ciclo for tradicional
console.log("=== 1. RECORRIDO CON FOR TRADICIONAL ===");
for (let i: number = 0; i < librosBiblioteca.length; i++) {
  console.log(`Libro [${i + 1}]: ${librosBiblioteca[i]}`);
}

//  Resolución con ciclo for...of
console.log("\n=== 2. RECORRIDO CON FOR...OF ===");
for (const titulo of librosBiblioteca) {
  console.log(`Título: ${titulo}`);
}

//  Resolución con método forEach()
console.log("\n=== 3. RECORRIDO CON FOREACH() ===");
librosBiblioteca.forEach((titulo: string, indice: number): void => {
  console.log(`${indice + 1} - ${titulo}`);
});