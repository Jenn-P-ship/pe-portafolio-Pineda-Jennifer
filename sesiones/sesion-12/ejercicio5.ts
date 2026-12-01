/*
  SEPARADOR ELEGIDO:
  Se utiliza un espacio en blanco (" ") entre cada fragmento recibido
  para que las palabras mantengan separación natural y no queden pegadas.
*/
function construirMensaje(...fragmentos: string[]): string {
  let mensajeCompleto: string = "";

  for (let i: number = 0; i < fragmentos.length; i++) {
    mensajeCompleto += fragmentos[i];

    // Agrega un espacio después de cada fragmento excepto después del último
    if (i < fragmentos.length - 1) {
      mensajeCompleto += " ";
    }
  }

  return mensajeCompleto;
}

// Pruebas con distinta cantidad de fragmentos de texto
const tramite1: string = construirMensaje("Estimado estudiante,", "su constancia de notas", "está lista.");
const tramite2: string = construirMensaje("Aviso:", "el trámite de inscripción", "finaliza hoy", "a las 5:00 p. m.");

console.log(tramite1);
console.log(tramite2);