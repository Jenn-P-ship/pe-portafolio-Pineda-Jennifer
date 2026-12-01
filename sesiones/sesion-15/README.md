# Sesión 15

**Introducción a tipos genéricos básicos (`<T>`)**

## Ejercicio 1: Extracción del elemento inicial
En los puntos de atención al cliente del Banco Agricola en San Miguel, se manejan distintas
colas de espera: una lista con los nombres de los usuarios en espera (string[]) y otra con los
números correlativos de tickets asignados (number[]).
Diseña e implementa una función genérica que reciba un arreglo con elementos de
cualquier tipo y devuelva únicamente el primer elemento de la colección. Comprueba su
comportamiento enviando tanto la lista de nombres como la lista de correlativos,
verificando que el tipo de dato devuelto se conserve exactamente sin usar conversiones
forzadas ni any.

## Ejercicio 2: Inversión de colecciones operativas
La tienda Galo en Usulután registra el historial de operaciones de despacho en orden
cronológico (montos de factura en dólares o códigos de despacho alfanuméricos) y necesita
visualizarlos en orden inverso para auditoría del cierre de caja.
Construye una función genérica que reciba un arreglo homogéneo de tipo T y retorne un
nuevo arreglo con los elementos en orden invertido. Asegúrate de que la colección original
no sea mutada y prueba la función con un arreglo de identificadores alfanuméricos y con un
arreglo de montos numéricos.

## Ejercicio 3: Envoltura de valor e identidad
Como parte de la arquitectura de validación de un sistema de registro académico en la
UNIVO, se necesita una función base que reciba un dato de entrada (DUI de estudiante,
código de carnet, o estado booleano de solvencia) y lo devuelva intacto para su posterior
procesamiento en la cadena de ejecución.
Declara una función genérica llamada identidad<T> que reciba un argumento de tipo T y
retorne exactamente ese mismo valor con su tipo correspondiente. Realiza pruebas
explícitas e inferidas pasando cadenas, números y valores booleanos.

## Ejercicio 4. any frente a un genérico
Analice las siguientes funciones:
 function conservaDatoAny(dato:any): any{
    return dato;
 }


 function conservaDatoGenerico<T>(dato:T): T{
    return dato;
 }

Realicen llamadas con valores de tipo string, number y boolean. Luego intenten aplicar
operaciones que no correspondan al tipo recibido.

Respondan:
### Respuestas — Ejercicio 4

1. **¿En cuál versión TypeScript conserva información sobre el tipo?**
   En `conservaDatoGenerico<T>`, ya que el parámetro de tipo `<T>` captura el tipo exacto del argumento enviado (`string`, `number` o `boolean`) y lo mantiene en el valor de retorno.
2. **¿En cuál versión podría pasar inadvertido un error?**
   En `conservaDatoAny`, porque el tipo `any` desactiva la comprobación de tipos de TypeScript y permite invocar métodos inexistentes para ese dato sin mostrar advertencias antes de ejecutar el programa.
3. **¿Qué ventajas ofrece el genérico?**
   Permite reutilizar una misma función para distintos tipos de datos manteniendo la seguridad de tipos, habilita el autocompletado preciso del editor según el tipo recibido y detecta errores en tiempo de compilación.
4. **¿Las dos funciones devuelven el mismo valor durante la ejecución?**
   Sí. Durante la ejecución en JavaScript, ambas funciones realizan exactamente la misma instrucción (`return dato;`) y devuelven el mismo valor en memoria.
5. **Si ambas devuelven el mismo valor, ¿por qué una alternativa es más segura?**
   Porque la seguridad ocurre antes de la ejecución osea en tiempo de compilación: el genérico impide compilar operaciones incompatibles con el tipo real del dato, evitando fallos inesperados (`TypeError`) cuando el sistema ya está en uso.


## Ejercicio 5: Conteo y reporte de colecciones heterogéneas
En un sistema de control de inventarios para tiendas de conveniencia en La Unión, se
reciben lotes de datos diversos: listas de códigos de barras, listas de descripciones de
producto y registros booleanos de existencia.
Crea una función genérica que reciba un arreglo de cualquier tipo y retorne una estructura o
mensaje que confirme la cantidad total de elementos procesados junto con la confirmación
de la operación. La función debe admitir colecciones de cualquier tipo asegurando que el
argumento de entrada sea estrictamente un arreglo tipado.

## Ejercicio 6: Argumentación técnica sobre seguridad de tipos
En una sesión de revisión de código (code review), un compañero propone sustituir todos
los parámetros genéricos por any bajo el argumento de que "ambos permiten recibir
cualquier tipo de dato y con any se escribe menos código".
Redacta uno o dos parrafos argumentando tu explicación técnica sólida donde justifiques por qué
el uso de any degrada la seguridad de tipos (type safety), anula el autocompletado del editor
y oculta errores en tiempo de compilación frente a la parametrización de tipos con <T>

### Respuesta — Ejercicio 6

Sustituir los parámetros genéricos `<T>` por `any` elimina el propósito principal de utilizar TypeScript, ya que `any` apaga por completo el sistema de verificación estática de tipos (*type safety*). Aunque ambos permiten recibir argumentos de distinta naturaleza, `any` rompe la relación entre el tipo de entrada y el tipo de salida: una vez que un dato pasa por una función tipada con `any`, el compilador pierde todo rastro de su estructura original y asume que cualquier propiedad o método es válido sobre él.

Como consecuencia directa, el editor pierde la capacidad de ofrecer autocompletado inteligente (*IntelliSense*) y, lo más crítico, oculta errores graves en tiempo de compilación —como intentar aplicar operaciones aritméticas a una cadena de texto o acceder a propiedades inexistentes—, trasladando esos fallos directamente al usuario final en tiempo de ejecución. En cambio, la parametrización con `<T>` ofrece la misma flexibilidad y reutilización de código sin sacrificar el contrato de tipos, garantizando que cada llamada conserve su tipo exacto y sea validada antes de ejecutarse.