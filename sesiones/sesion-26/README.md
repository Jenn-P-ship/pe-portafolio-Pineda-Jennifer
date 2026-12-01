# Sesión 26

**Recorridos de arreglos (`for`, `for...of`, `forEach`)**
## Inventario de una tienda 
Una tienda tiene una lista tipada de productos. Presenta cada nombre en consola mediante for...of, de manera que el programa funcione aunque se agreguen nuevos productos.

## Listado de estudiantes:
Una docente necesita mostrar la posición y el nombre de cada estudiante de un grupo. Utiliza un for tradicional e identifica cómo convertir el índice del arreglo en un número de lista comprensible para las personas.

## Reporte de calificaciones:
Un coordinador dispone de un arreglo de notas numéricas. Utiliza forEach() para imprimir cada calificación con un mensaje uniforme y formato legible.

## Conteo por condición:
En un registro de notas, determina cuántos estudiantes alcanzaron la nota mínima de aprobación. Decide qué recorrido utilizar y combina el ciclo con un condicional; muestra el conteo final.

## Total de ventas
Una cafetería universitaria almacena los precios de sus ventas en un arreglo de números. Recorre los importes y calcula cuánto dinero se recaudó en total; presenta el resultado en dólares con dos decimales.

## Comparación de recorridos
Una biblioteca necesita mostrar los títulos de sus libros. Resuelve la misma necesidad con for, for...of y forEach(). Compara las tres versiones y explica cuál consideras más legible y en qué situación elegirías otra.




## Análisis y comparación de recorridos

### Conversión de índice a número de lista (Listado de estudiantes)
Dado que los arreglos en TypeScript comienzan su indexación en `0`, el primer estudiante ocupa la posición `0`. Para mostrar un número de lista comprensible para las personas (iniciando en `1`), se suma una unidad al índice actual mediante la expresión `i + 1`.

### Elección del recorrido para conteo por condición
Se seleccionó **`for...of`** combinado con una estructura condicional `if` porque únicamente se necesita inspeccionar el valor de cada calificación almacenada para compararla con la nota mínima, sin requerir el índice posicional ni modificar el arreglo original.

### Comparación de recorridos (`for`, `for...of`, `forEach()`)
* **¿Cuál considero más legible?**
  El ciclo **`for...of`** es el más legible y limpio cuando solo se necesita leer cada elemento del arreglo, ya que elimina la declaración de variables contadoras (`i`), condiciones de límite (`i < arreglo.length`) e incrementos (`i++`), expresando directamente la intención de recorrer cada título.
* **¿En qué situación elegiría otra alternativa?**
  * Elegiría el **`for` tradicional** cuando necesite tener control total sobre los índices (por ejemplo, recorrer el arreglo en orden inverso, saltar posiciones de dos en dos, detener el ciclo anticipadamente con `break` o modificar elementos por su índice).
  * Elegiría **`forEach()`** cuando desee ejecutar una acción uniforme mediante un *callback* sobre todos los elementos teniendo acceso directo tanto al valor como a su índice sin gestionar manualmente un contador.