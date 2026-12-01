# Sesión 16
**Paso de parámetros por valor y por referencia**

## Ejercicio 1. ¿Cambió realmente el precio?
Una pequeña tienda registra el precio de un producto en una variable. Se desea crear una
función llamada duplicarPrecio que reciba el precio y multiplique el parámetro por dos.
Antes de ejecutar el programa, determine qué sucederá con la variable que contiene el
precio original después de llamar a la función.
Implemente el programa, muestre el valor antes y después de la llamada y explique con sus
propias palabras por qué obtuvo ese resultado.

## Ejercicio 2. Lista de estudiantes presentes
Un docente mantiene un arreglo con los nombres de estudiantes que han registrado
asistencia:
const presentes: string[] = ["Ana", "Carlos", "Mario"];
Diseñe una función que reciba este arreglo y agregue un nuevo estudiante.
Antes de ejecutarla, escriba su predicción:
¿El arreglo presentes tendrá tres o cuatro elementos después de ejecutar la función?
Compruebe posteriormente su hipótesis ejecutando el programa.
Además, determine si el comportamiento observado es igual o diferente al del ejercicio
anterior.

## Ejercicio 3- 4- 6
No se realizaran

## Ejercicio 5. Función segura vs. función con efecto secundario
Un negocio necesita aplicar un aumento de $0.25 a una lista de precios.
Diseñe dos alternativas:
Alternativa A: una función que modifique directamente el arreglo recibido.
Alternativa B: una función que permita obtener los precios modificados sin alterar la
colección original.
Después de probar ambas alternativas, determine:
• cuál produce un efecto secundario;
• cuál conserva los datos originales;
• en qué situación utilizaría cada alternativa.
No se proporciona el mecanismo para copiar el arreglo: investigue una alternativa
compatible con TypeScript y justifique su elección.

## Respuestas de análisis

### Ejercicio 1. ¿Cambió realmente el precio?
* **Predicción:** La variable original `precioProducto` conserva su valor inicial (`15`) y no cambia tras ejecutar la función.
* **Explicación:** En TypeScript, los datos primitivos (`number`, `string`, `boolean`) se pasan **por valor**. Esto significa que la función recibe una copia independiente del dato; multiplicar el parámetro interno no altera la variable externa original.

### Ejercicio 2. Lista de estudiantes presentes
* **Predicción:** El arreglo `presentes` pasa de tener tres elementos a tener **cuatro elementos** (`["Ana", "Carlos", "Mario", "Lucía"]`).
* **Comparación con el Ejercicio 1:** El comportamiento es **opuesto**. A diferencia de los números, los arreglos se pasan **por referencia**: la función recibe la referencia al mismo arreglo en memoria, por lo que cualquier cambio realizado sobre el parámetro modifica directamente la colección original.

### Ejercicio 5. Función segura vs. función con efecto secundario
* **¿Cuál produce un efecto secundario?** La **Alternativa A**, ya que altera directamente el contenido del arreglo externo recibido como argumento.
* **¿Cuál conserva los datos originales?** La **Alternativa B**, porque trabaja sobre una copia independiente y devuelve un nuevo arreglo sin tocar el original.
* **¿En qué situación utilizaría cada alternativa?**
  * **Alternativa A:** Cuando se necesita actualizar definitivamente una lista única en memoria (por ejemplo, aplicar un ajuste oficial permanente al catálogo activo) y no se requiere conservar los precios anteriores.
  * **Alternativa B:** Cuando se necesitan simular escenarios, generar reportes comparativos o mostrar precios proyectados manteniendo intactos los datos históricos originales.
* **Mecanismo elegido para copiar el arreglo y justificación:** he usado el **operador de propagación (`[...listaPrecios]`)** porque es sintaxis nativa de TypeScript/JavaScript, conserva automáticamente el tipado `number[]` sin conversiones adicionales y realiza una copia superficial (*shallow copy*) que desvincula la referencia del arreglo original para arreglos de valores primitivos.