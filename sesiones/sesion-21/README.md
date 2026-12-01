# Sesión 21
**Arreglos tipados**
Declaración, acceso, modificación, length e índices válidos

## 1: Declaración y acceso
Modalidad: individual. Resuelve cada reto en un bloque identificado. Antes de ejecutar, predice el resultado de los accesos solicitados.

- Calificaciones: declara un arreglo de cinco calificaciones, muestra el arreglo completo, la tercera calificación y la cantidad almacenada.
- Equipo de trabajo: guarda cuatro nombres y muestra el primero, el último mediante length y la cantidad de integrantes.
Pregunta de análisis: explica por qué la tercera posición utiliza el índice 2.


## 2: Modificación y detección de errores
- Actualización de precios: declara cuatro precios de productos escolares, muestra el arreglo original, corrige el segundo precio y presenta el arreglo actualizado.

- Acceso fuera de rango: analiza const departamentos: string[] = ["San Miguel", "La Unión", "Morazán"]; y determina qué sucede al consultar departamentos[3]. Corrige el acceso y muestra el último elemento con length.
Justificación: escribe cuántos elementos contiene el arreglo anterior y cuáles son sus índices válidos.

## 3: Tipos y sintaxis
- Asistencia semanal: representa con valores booleanos la asistencia de lunes a viernes. Muestra el registro completo, el lunes, miércoles y viernes, y la cantidad de días.
- Dos formas de declarar: escribe la misma lista de tres municipios con string[] y Array<string>. Accede al segundo municipio de ambos arreglos y explica cuál sintaxis te resulta más legible.

## Predicciones y respuestas de análisis

### 1. Declaración y acceso
* **Predicción de resultados:**
  * En `calificaciones`: se imprimirá la lista completa de 5 notas, el acceso al índice `2` devolverá la tercera nota (`9.2`) y `.length` devolverá `5`.
  * En `equipoTrabajo`: el índice `0` mostrará al primer integrante (`"Jennifer"`), `equipoTrabajo[equipoTrabajo.length - 1]` mostrará al último (`"Sofía"`) y `.length` devolverá `4`.
* **¿Por qué la tercera posición utiliza el índice 2?**
  Porque los arreglos en TypeScript comienzan su conteo desde el **índice `0`**. De este modo, el primer elemento ocupa la posición `0`, el segundo la posición `1` y el tercer elemento ocupa el índice `2`.

---

### 2. Modificación y detección de errores
* **¿Qué sucede al consultar `departamentos[3]`?**
  Devuelve **`undefined`**, ya que se está intentando leer una posición de memoria que no existe dentro del arreglo (acceso fuera de rango).
* **Justificación de elementos e índices válidos:**
  El arreglo `departamentos` contiene **3 elementos**, por lo que sus únicos índices válidos son **`0`**, **`1`** y **`2`** (desde `0` hasta `departamentos.length - 1`).

---

### 3. Tipos y sintaxis
* **Comparación de legibilidad (`string[]` vs `Array<string>`):**
  Ambas sintaxis funcionan exactamente igual en TypeScript, pero **`string[]`** resulta más legible y directa porque es más concisa y evita el uso de paréntesis angulares (`< >`), facilitando la lectura rápida del código.