const estudiantesGrupo: string[] = [
  "Jennifer Pineda",
  "Carlos Mendoza",
  "Valeria Gómez",
  "Luis Martínez",
  "Sofía Hernández"
];

console.log("=== LISTADO OFICIAL DE ESTUDIANTES ===");

// Uso de for tradicional para disponer del índice numérico (i)
for (let i: number = 0; i < estudiantesGrupo.length; i++) {
  // Como los índices inician en 0, sumamos 1 (i + 1) para obtener el número de lista humano
  const numeroLista: number = i + 1;
  console.log(`${numeroLista}. ${estudiantesGrupo[i]}`);
}