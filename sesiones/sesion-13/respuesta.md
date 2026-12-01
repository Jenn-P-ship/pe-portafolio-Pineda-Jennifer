# Conviene usar callbacks en lugar de repetir una función completa para cada operación por las siguientes razones:

* Reutilización de la función principal: Una función de orden superior funciona como una "central de operaciones" que mantiene intacta su estructura y lógica base, permitiendo usarla para múltiples tareas sin tener que escribirla de nuevo cada vez.

* Eliminación de código repetido: Evita copiar y pegar bloques completos de código cuando lo único que cambia es el cálculo, la validación o la acción específica que se desea ejecutar sobre los datos.

* Flexibilidad y cambio de comportamiento: Permite modificar el resultado o el comportamiento de un mismo proceso simplemente enviando como argumento un callback distinto (por ejemplo, enviar duplicar o calcularCuadrado a procesarNumero, o cambiar las acciones previas y posteriores en ejecutarProceso).

* Separación de responsabilidades: La función principal se enfoca únicamente en coordinar el flujo general sin necesidad de conocer los detalles internos de cada operación, mientras que cada callback se encarga de resolver una tarea puntual.

* Verificación de tipos en TypeScript: Al tipar el parámetro del callback (por ejemplo, (valor: number) => number o (valor: string) => boolean), TypeScript comprueba automáticamente que cualquier función enviada cumpla con los parámetros y el tipo de retorno esperados, evitando errores de compatibilidad.