# Sesión 19

**Finalizacion de la unidad 2** 

Responde individualmente, sin consultar tus apuntes. Para cada situación, escribe qué concepto usarías y explica brevemente tu elección.

- Debes saludar a un estudiante que puede proporcionar o no su apellido.
- Una librería aplica un descuento del 10 % cuando no se indica otro porcentaje.
- Necesitas sumar notas, pero la cantidad recibida puede cambiar en cada llamada.
- Quieres que una función reciba la operación que debe realizar sobre un número.
- Necesitas una función que devuelva el dato recibido conservando su tipo.
- Una función cambia una propiedad de un objeto recibido. ¿Podría observarse ese cambio fuera de la función?
- Quieres sumar los primeros N números con una función que se llame a sí misma.


---

## Respuestas

* **Debes saludar a un estudiante que puede proporcionar o no su apellido.**
  * **Concepto:** Parámetros opcionales (`apellido?: string`).
  * **Explicación:** Permite que el parámetro `apellido` sea omitido al invocar la función sin generar un error de compilación. Si no se envía, su valor será `undefined` y la función podrá saludar usando únicamente el nombre.

* **Una librería aplica un descuento del 10 % cuando no se indica otro porcentaje.**
  * **Concepto:** Parámetros con valores por defecto (`descuento: number = 10`).
  * **Explicación:** Establece `10` como valor automático cuando quien llama a la función omite el segundo argumento, pero permite enviar un porcentaje distinto cuando existe una promoción especial.

* **Necesitas sumar notas, pero la cantidad recibida puede cambiar en cada llamada.**
  * **Concepto:** Parámetros *rest* tipados (`...notas: number[]`).
  * **Explicación:** Permite recibir una cantidad indefinida de argumentos individuales separados por comas y los agrupa automáticamente dentro de un arreglo tipado `number[]` para recorrerlos y sumarlos.

* **Quieres que una función reciba la operación que debe realizar sobre un número.**
  * **Concepto:** Funciones de orden superior y *callbacks* tipados (`operacion: (valor: number) => number`).
  * **Explicación:** Permite enviar una función como argumento a otra función principal, separando la estructura general de la operación específica y verificando que los tipos de entrada y retorno sean compatibles.

* **Necesitas una función que devuelva el dato recibido conservando su tipo.**
  * **Concepto:** Tipos genéricos básicos (`<T>`, por ejemplo `function conservar<T>(dato: T): T`).
  * **Explicación:** El parámetro de tipo `<T>` captura el tipo exacto del dato enviado en cada invocación y lo conserva en el valor retornado, manteniendo el autocompletado y la seguridad de tipos sin usar `any`.

* **Una función cambia una propiedad de un objeto recibido. ¿Podría observarse ese cambio fuera de la función?**
  * **Concepto:** Paso de parámetros por referencia.
  * **Explicación:** **Sí, el cambio se observa fuera de la función.** En TypeScript los objetos (al igual que los arreglos) se pasan por referencia, lo que significa que el parámetro apunta al mismo objeto en memoria y cualquier modificación sobre sus propiedades altera directamente al objeto original.

* **Quieres sumar los primeros N números con una función que se llame a sí misma.**
  * **Concepto:** Funciones recursivas tipadas (con caso base y paso recursivo).
  * **Explicación:** La función se invoca a sí misma sumando el número actual `N` con el resultado de `N - 1`, reduciendo el problema en cada llamada hasta llegar a un caso base (`N === 0`) que detiene la recursión.