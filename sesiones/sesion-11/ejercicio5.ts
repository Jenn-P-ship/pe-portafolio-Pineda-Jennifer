// Número máximo de resultados con valor por defecto en 5
function configurarBusqueda(textoBusqueda: string, limiteResultados: number = 5): void {
  console.log(`Buscando cursos relacionados con "${textoBusqueda}" (máximo ${limiteResultados} resultados).`);
}

// Pruebas con límite predeterminado y con límite personalizado
configurarBusqueda("TypeScript");
configurarBusqueda("Desarrollo Web", 12);