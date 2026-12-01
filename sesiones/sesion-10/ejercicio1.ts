// Función tradicional que recibe largo y ancho y retorna el área
function calcularAreaRectangulo(largo: number, ancho: number): number {
  const area: number = largo * ancho;
  return area;
}

// Prueba con dos espacios diferentes
const areaSala: number = calcularAreaRectangulo(6.5, 4);
const areaLocalComercial: number = calcularAreaRectangulo(10, 5.5);

console.log(`El área de la sala de reuniones es de ${areaSala} m².`);
console.log(`El área del local comercial es de ${areaLocalComercial} m².`);