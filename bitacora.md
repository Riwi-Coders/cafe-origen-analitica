# Bitácora — Café Origen Analítica

## MiniReto 1 — Exploración de datos

### Casos borde detectados

#### 1. Inconsistencia en el nombre de una ciudad

En el índice 4 del arreglo, la ciudad aparece escrita como `"medellín"` en lugar de `"Medellín"`.

**Decisión:** Conservar los datos originales, pero convertir los nombres de las ciudades a minúsculas y eliminar los espacios al principio y al final al momento de compararlos. De esta manera, `"Medellín"` y `"medellín"` se reconocen como la misma ciudad. La normalización de tildes queda como una posible mejora futura.

#### 2. Venta con cantidad igual a cero

En el índice 7 del arreglo (venta con `id: 8`), encontramos un producto con `cantidad: 0`. Considero que es un dato sospechoso, ya que no representa una compra efectiva.

**Decisión:** Mantener el registro original. Como su cantidad es cero, no aporta unidades ni ingresos al total vendido. Además, no se cuenta como venta efectiva para calcular el ticket promedio.

#### 3. Clientes repetidos

Un mismo cliente puede aparecer en varios registros porque ha realizado compras en diferentes momentos. Por ejemplo, el cliente `C01` aparece en tres ventas distintas.

Esto no representa un error, pero podría generar resultados incorrectos si queremos conocer la cantidad de clientes únicos.

**Decisión:** Conservar todas las compras realizadas, pero contar cada cliente una sola vez cuando se necesite calcular la cantidad de clientes únicos.

### Diccionario de datos

El historial de ventas está representado mediante un arreglo de objetos llamado `ventas`. Cada objeto corresponde a un registro de venta y contiene siete propiedades.

| Propiedad | Tipo de dato | Descripción |
|---|---|---|
| `id` | number | Identificador único de cada venta. |
| `fecha` | string | Fecha de la venta en formato AAAA-MM-DD. |
| `cliente` | string | Código que identifica al cliente que realizó la compra. |
| `producto` | string | Nombre del producto vendido. |
| `ciudad` | string | Ciudad donde se registró la venta. |
| `cantidad` | number | Número de unidades del producto registradas en la venta. |
| `precio` | number | Precio por unidad del producto, expresado en pesos colombianos (COP). |

---

## MiniReto 2 — Analítica de ventas

### 1. Pseudocódigo de las funciones

#### valorVenta(venta)

```text
INICIO
    subtotal ← venta.cantidad * venta.precio
    RETORNAR subtotal
FIN
```

#### totalVendido(ventas)

```text
INICIO
    total ← 0
    PARA CADA venta EN ventas
        total ← total + valorVenta(venta)
    FIN PARA
    RETORNAR total
FIN
```

#### unidadesVendidas(ventas)

```text
INICIO
    total ← 0
    PARA CADA venta EN ventas
        total ← total + venta.cantidad
    FIN PARA
    RETORNAR total
FIN
```

#### ventaMayor(ventas)

```text
INICIO
    SI ventas está vacío ENTONCES
        RETORNAR null
    FIN SI
    mayor ← primera venta del arreglo
    PARA CADA venta EN ventas
        SI valorVenta(venta) > valorVenta(mayor) ENTONCES
            mayor ← venta
        FIN SI
    FIN PARA
    RETORNAR mayor
FIN
```

#### ticketPromedio(ventas)

```text
INICIO
    contador ← 0
    PARA CADA venta EN ventas
        SI venta.cantidad > 0 ENTONCES
            contador ← contador + 1
        FIN SI
    FIN PARA
    SI contador = 0 ENTONCES
        RETORNAR null
    FIN SI
    promedio ← totalVendido(ventas) / contador
    RETORNAR promedio
FIN
```

#### ventasPorCiudad(ventas, ciudad)

```text
INICIO
    total ← 0
    ciudadBuscada ← convertir ciudad a minúsculas y quitar espacios extremos
    PARA CADA venta EN ventas
        ciudadActual ← convertir venta.ciudad a minúsculas y quitar espacios extremos
        SI ciudadActual = ciudadBuscada ENTONCES
            total ← total + valorVenta(venta)
        FIN SI
    FIN PARA
    RETORNAR total
FIN
```

### 2. Tablas de traza

#### Tabla 1 — totalVendido(ventas)

Esta tabla representa cómo se acumula el valor de las 12 ventas mediante la función `valorVenta()`.

| Iteración | ID de venta | Valor de venta (COP) | Total acumulado (COP) |
|---|---|---|---|
| Inicial | — | — | 0 |
| 1 | 1 | 84000 | 84000 |
| 2 | 2 | 26000 | 110000 |
| 3 | 3 | 95000 | 205000 |
| 4 | 4 | 42000 | 247000 |
| 5 | 5 | 135000 | 382000 |
| 6 | 6 | 52000 | 434000 |
| 7 | 7 | 120000 | 554000 |
| 8 | 8 | 0 | 554000 |
| 9 | 9 | 90000 | 644000 |
| 10 | 10 | 168000 | 812000 |
| 11 | 11 | 95000 | 907000 |
| 12 | 12 | 78000 | 985000 |

**Resultado:** La función retorna `985000` COP.

**Observación:** La venta con `id: 8` no incrementa el acumulador porque su cantidad es cero.

#### Tabla 2 — ventaMayor(ventas)

Esta tabla muestra cómo cambia la variable `mayor` al comparar el valor de cada venta con el máximo encontrado hasta ese momento.

| Iteración | ID evaluado | Valor evaluado (COP) | ID de mayor | Valor máximo (COP) |
|---|---|---|---|---|
| Inicial | — | — | 1 | 84000 |
| 1 | 1 | 84000 | 1 | 84000 |
| 2 | 2 | 26000 | 1 | 84000 |
| 3 | 3 | 95000 | 3 | 95000 |
| 4 | 4 | 42000 | 3 | 95000 |
| 5 | 5 | 135000 | 5 | 135000 |
| 6 | 6 | 52000 | 5 | 135000 |
| 7 | 7 | 120000 | 5 | 135000 |
| 8 | 8 | 0 | 5 | 135000 |
| 9 | 9 | 90000 | 5 | 135000 |
| 10 | 10 | 168000 | 10 | 168000 |
| 11 | 11 | 95000 | 10 | 168000 |
| 12 | 12 | 78000 | 10 | 168000 |

**Resultado:** La función retorna el objeto completo de la venta con `id: 10`, correspondiente a cuatro unidades de `Origen Huila 500 g`, por un valor total de `168000` COP.

**Observación:** La variable `mayor` solo cambia cuando encuentra una venta cuyo valor supera al máximo anterior.

### 3. Resultados de las pruebas

Se realizaron pruebas con el arreglo completo de 12 registros, un arreglo con un solo elemento y un arreglo vacío.

#### Arreglo completo

| Función | Resultado |
|---|---|
| `valorVenta(ventas[0])` | 84000 |
| `totalVendido(ventas)` | 985000 |
| `unidadesVendidas(ventas)` | 21 |
| `ventaMayor(ventas)` | Objeto de la venta con `id: 10` |
| `ticketPromedio(ventas)` | 89545.45454545454 |
| `ventasPorCiudad(ventas, "Medellín")` | 356000 |

#### Arreglo con un solo elemento

Se utiliza `[ventas[0]]`, que contiene únicamente el registro de la primera venta.

| Función | Resultado |
|---|---|
| `totalVendido([ventas[0]])` | 84000 |
| `unidadesVendidas([ventas[0]])` | 2 |
| `ventaMayor([ventas[0]])` | Objeto de la venta con `id: 1` |
| `ticketPromedio([ventas[0]])` | 84000 |
| `ventasPorCiudad([ventas[0]], "Medellín")` | 84000 |

#### Arreglo vacío

| Función | Resultado |
|---|---|
| `totalVendido([])` | 0 |
| `unidadesVendidas([])` | 0 |
| `ventaMayor([])` | null |
| `ticketPromedio([])` | null |
| `ventasPorCiudad([], "Medellín")` | 0 |

La función `valorVenta()` recibe un objeto individual y no un arreglo, por lo que se prueba directamente con un registro de venta.

#### Conclusiones

Las seis funciones permiten analizar los registros de Café Origen utilizando ciclos, condicionales, acumuladores y funciones reutilizables.

Las pruebas confirman que:

- Los acumuladores retornan `0` cuando reciben un arreglo vacío.
- `ventaMayor()` retorna `null` cuando no existe ninguna venta para comparar.
- `ticketPromedio()` retorna `null` cuando no existen ventas con cantidad mayor que cero, evitando dividir entre cero.
- `ventasPorCiudad()` compara los nombres de las ciudades sin distinguir mayúsculas y minúsculas, y elimina espacios extremos.
- Los registros originales se conservan sin modificar sus valores.

## MiniReto 3 — Métodos de arreglos

### 1. Análisis de las funciones

| Función | ¿Qué recorro? | ¿Qué filtro? | ¿Qué transformo? | ¿Qué acumulo? | ¿Cómo agrupo? |
|---|---|---|---|---|---|
| `totalVendidoM()` | Ventas | — | Ventas a valores monetarios | Ingresos | — |
| `unidadesVendidasM()` | Ventas | — | Ventas a cantidades | Unidades | — |
| `ventasPorCiudadM()` | Ventas | Por ciudad | Normalizo el nombre de la ciudad | Ingresos | — |
| `totalPorCiudad()` | Ventas | — | Normalizo ciudades | Ingresos | Por ciudad |
| `unidadesPorProducto()` | Ventas | — | — | Unidades | Por producto |
| `topProductosPorValor()` | Ventas | — | Objeto a arreglo | Ingresos | Por producto |

### 2. Verificación

Se compararon las funciones desarrolladas con ciclos y sus equivalentes con métodos de arreglos mediante `src/verificar.js`.

- `totalVendido()` vs. `totalVendidoM()`: **OK**
- `unidadesVendidas()` vs. `unidadesVendidasM()`: **OK**
- `ventasPorCiudad()` vs. `ventasPorCiudadM()`: **OK**

### 3. Conclusión

Aprendí a utilizar `map()`, `filter()` y `reduce()` para transformar, filtrar y acumular datos. También utilicé objetos para agrupar ventas, `Object.entries()` para convertirlos en arreglos, `sort()` para ordenarlos y `slice()` para seleccionar los primeros resultados.

El arreglo original de ventas no se modificó.

## MiniReto 4 — Reporte y depuración

### Error 1: Ciudades duplicadas

- **Síntoma:** Bogotá aparece más de una vez.
- **Entrada:** `"Bogotá"`, `"Bogotá "` y `"bogotá"`.
- **Hipótesis:** Diferencias de escritura generan claves distintas.
- **Prueba:** Agrupar tres ventas de $26.000 con las variantes anteriores.
- **Causa probable:** Falta de normalización de las ciudades.
- **Corrección:** Utilizar `trim()` y `toLowerCase()`.
- **Resultado:** Una sola Bogotá con $78.000.

### Error 2: Ticket promedio NaN

- **Síntoma:** El ticket promedio muestra `NaN`.
- **Entrada:** Fecha sin ventas (`2026-01-01`).
- **Hipótesis:** División entre cero.
- **Prueba:** Calcular el ticket promedio de un arreglo vacío.
- **Causa probable:** Operación `0 / 0`.
- **Corrección:** Retornar `null` cuando no existen ventas efectivas y controlar el resultado en el reporte.
- **Resultado:** Se muestra "No hay ventas efectivas".

### Conclusión

Las pruebas demuestran que la versión actual previene ambos errores en los casos evaluados. También se refactorizó el resumen por fecha para evitar código repetido.

## MiniReto 5 — Análisis de rendimiento

### Predicciones de rendimiento

Antes de realizar las mediciones, predigo que:

- totalVendidoMedido realizará n operaciones.
- ventaMayorMedido realizará 2n operaciones.
- totalPorCiudadMedido realizará 2n operaciones.

Si la cantidad de ventas aumenta 10 veces, la cantidad de operaciones también aumentará 10 veces.

Por lo tanto, las tres funciones tendrán una complejidad temporal O(n).

### Resultados experimentales

| n | totalVendido | ventaMayor | totalPorCiudad | primeraVenta |
|---:|---:|---:|---:|---:|
| 100 | 100 | 200 | 200 | 1 |
| 1000 | 1000 | 2000 | 2000 | 1 |
| 10000 | 10000 | 20000 | 20000 | 1 |
| 100000 | 100000 | 200000 | 200000 | 1 |

### Clasificación temporal y espacial

- `generarVentas`: O(n), genera un objeto por iteración.
- `generarVentas`: espacio O(n) incluyendo el arreglo generado y O(1) de espacio auxiliar.
- `totalVendidoMedido`: O(n), visita cada venta una vez.
- `ventaMayorMedido`: O(n), realiza n visitas y n comparaciones.
- `totalPorCiudadMedido`: O(n), realiza n visitas y n comparaciones.
- `primeraVentaMedido`: O(1), accede directamente al primer elemento.

### Conclusión

Las mediciones coincidieron con las predicciones. Al multiplicar la entrada por 10, las operaciones de los algoritmos lineales también se multiplicaron por 10, mientras que las del algoritmo constante permanecieron iguales.

Una iteración puede contener varias operaciones. Por ello, contar operaciones no es necesariamente lo mismo que contar iteraciones.

El criterio de medición utilizado contabiliza las visitas y comparaciones relevantes, no todas las instrucciones ejecutadas por JavaScript.

## MiniReto 6 — El reporte que se volvió lento

### Traza de ciclos anidados

Para un arreglo de cinco ventas:

| i | Valores de j | Comparaciones | Acumulado |
|---|---|---:|---:|
| 0 | 1, 2, 3, 4 | 4 | 4 |
| 1 | 2, 3, 4 | 3 | 7 |
| 2 | 3, 4 | 2 | 9 |
| 3 | 4 | 1 | 10 |
| 4 | Ninguno | 0 | 10 |

El ciclo interno comienza en `j = i + 1`, evitando comparar una venta consigo misma y repetir comparaciones inversas.

**Generalización:**

- Comparaciones por iteración de `i`: `n - i - 1`.
- Comparaciones totales: `n * (n - 1) / 2`.
- Para cinco ventas: `5 * 4 / 2 = 10`.

El número de comparaciones entre clientes presenta un crecimiento cuadrático, O(n²). El costo adicional de `includes()` se analizará posteriormente.

### Estimación de tiempos

Tomando como referencia la medición de 16.000 ventas (1.257 segundos), se realizaron las siguientes predicciones bajo un modelo de crecimiento cuadrático:

| Ventas | Factor de entrada | Factor cuadrático | Tiempo estimado |
|---:|---:|---:|---:|
| 100.000 | 6.25 | 39.0625 | 49.10 s |
| 1.000.000 | 62.5 | 3906.25 | 4910.16 s |

### Verificación experimental

- Tiempo estimado para 100.000 ventas: 49.10 segundos.
- Tiempo real: 119.288 segundos.
- El tiempo real fue aproximadamente 2.43 veces el estimado.

No se ejecutó la prueba de 1.000.000 de ventas debido a su elevado tiempo estimado.

### Análisis del costo oculto

El método `includes()` realiza una búsqueda lineal dentro del arreglo `recurrentes`.

Aunque los dos ciclos anidados presentan un crecimiento cuadrático, `includes()` introduce un recorrido adicional cuando coinciden los clientes.

En el peor caso, pueden existir muchos clientes recurrentes acumulados y numerosas búsquedas de un cliente ubicado al final del arreglo.

Por tanto:

- Ciclos anidados: O(n²).
- Búsqueda con `includes()`: O(n) en el peor caso.
- Complejidad temporal completa en el peor caso: O(n³).

Este costo adicional puede contribuir a la diferencia entre el tiempo estimado y el tiempo real, aunque no se ha comprobado que sea su única causa.

### Conclusión

El reporte funciona como un secretario que debe revisar cada venta y compararla con las demás para identificar clientes que han comprado más de una vez. Cada vez que encuentra una coincidencia, también debe revisar la lista de clientes recurrentes para evitar registrar al mismo cliente nuevamente.

A medida que aumenta la cantidad de ventas, estas revisiones se multiplican considerablemente. Durante las pruebas, procesar 100.000 ventas tomó casi dos minutos. Por esta razón, es necesario mejorar la forma en que se identifican y registran los clientes recurrentes, evitando revisiones innecesarias y reduciendo el tiempo de espera.

### Paso 6 — Clasificación de la complejidad del motor

Se analizaron las funciones del motor considerando su complejidad temporal y espacial en el peor caso.

- `n`: cantidad de ventas.
- `c`: cantidad de ciudades diferentes.
- `p`: cantidad de productos diferentes.

#### Tabla de complejidades

| Función | Temporal | Espacial | Justificación espacial |
|---|---|---|---|
| `valorVenta()` | O(1) | O(1) | Almacena un subtotal numérico. |
| `totalVendido()` | O(n) | O(1) | Utiliza un acumulador. |
| `unidadesVendidas()` | O(n) | O(1) | Utiliza un acumulador. |
| `ventaMayor()` | O(n) | O(1) | Conserva una referencia a la venta mayor. |
| `ticketPromedio()` | O(n) | O(1) | Utiliza acumuladores numéricos sin crear arreglos. |
| `ventasPorCiudad()` | O(n) | O(1) | Acumula el valor de las ventas. |
| `totalVendidoM()` | O(n) | O(n) | `map()` crea un arreglo adicional. |
| `unidadesVendidasM()` | O(n) | O(n) | `map()` crea un arreglo adicional. |
| `ventasPorCiudadM()` | O(n) | O(n) | `filter()` crea un arreglo adicional. |
| `totalPorCiudad()` | O(n) | O(c) | Almacena una propiedad por ciudad diferente. |
| `unidadesPorProducto()` | O(n) | O(p) | Almacena una propiedad por producto diferente. |
| `topProductosPorValor()` | O(n + p log p) | O(p) | Crea estructuras adicionales según los productos diferentes. |
| `ventasDelDia()` | O(n) | O(n) | `filter()` puede almacenar todas las ventas. |
| `clientesRecurrentes()` | O(n³) | O(n) | Almacena clientes recurrentes sin duplicados. |
| `primeraVenta()` | O(1) | O(1) | Accede directamente al primer elemento. |
| `totalVendidoMedido()` | O(n) | O(1) | Utiliza un acumulador y un contador. |
| `ventaMayorMedido()` | O(n) | O(1) | Conserva una referencia y un contador. |
| `totalPorCiudadMedido()` | O(n) | O(c) | Agrupa por ciudades y utiliza un contador. |
| `primeraVentaMedido()` | O(1) | O(1) | Acceso directo y actualización del contador. |
| `totalCiudadCadena()` | O(n) | O(n) | Crea tres arreglos intermedios. |
| `totalCiudadUnaPasada()` | O(n) | O(1) | Utiliza un acumulador sin arreglos intermedios. |

#### Consideraciones especiales

Las funciones de agrupación dependen de la cantidad de ciudades o productos diferentes.

| Función | Espacial con catálogo fijo | Espacial en el peor caso general |
|---|---|---|
| `totalPorCiudad()` | O(1) | O(n) |
| `unidadesPorProducto()` | O(1) | O(n) |
| `topProductosPorValor()` | O(1) | O(n) |
| `totalPorCiudadMedido()` | O(1) | O(n) |

Nuestro generador utiliza cuatro ciudades y cinco productos. Mientras estos catálogos permanezcan fijos, las estructuras de agrupación no aumentarán proporcionalmente a la cantidad de ventas.

En `topProductosPorValor()`, la complejidad temporal es O(n) con un catálogo fijo y O(n log n) en el peor caso general, considerando el costo del ordenamiento en Node.js.

#### Conclusión del aprendizaje

La complejidad temporal representa el crecimiento de la cantidad de operaciones, mientras que la complejidad espacial representa el crecimiento de la memoria adicional necesaria.

Un algoritmo puede realizar millones de operaciones utilizando una cantidad constante de memoria. Modificar repetidamente una variable no significa crear nuevas variables.

Las funciones instrumentadas conservan su clasificación Big O porque actualizar el contador añade un costo constante por operación.

Los métodos de arreglos pueden mejorar la legibilidad del código, pero también pueden generar estructuras intermedias que aumentan el consumo de memoria.

### Paso 7 — Elección de la implementación definitiva

Se seleccionó `totalCiudadUnaPasada()` como implementación principal del motor debido a las siguientes ventajas:

- Realiza un único recorrido del arreglo.
- No crea arreglos adicionales.
- Tiene una complejidad espacial O(1), frente a O(n) de la versión encadenada.
- Mantiene una complejidad temporal O(n).
- Su implementación es sencilla de leer y mantener.

Aunque la cadena de métodos es declarativa y legible, la versión de una pasada resulta más adecuada para un servidor con memoria limitada.

Se conservarán ambas implementaciones para demostrar la comparación de rendimiento y consumo de recursos.

## MiniReto 8 — Informe de rendimiento v0.2

### Actividades realizadas

- Clasificación temporal y espacial de las 21 funciones.
- Medición del rendimiento con 10.000 ventas.
- Proyección del rendimiento con 1.000.000 de ventas.
- Clasificación de las funciones según su nivel de riesgo.
- Diseño de un plan de optimización para clientesRecurrentes.

### Revisión técnica asistida por IA

Observación:

La proyección de clientesRecurrentes utiliza O(n²),
aunque su complejidad temporal en el peor caso es O(n³).

Respuesta:

Se utiliza el comportamiento experimental como modelo
de proyección. Se incorporaron las mediciones anteriores
para justificar esta decisión, diferenciando las
estimaciones experimentales del peor caso teórico.

### Aprendizaje

Comprendí que optimizar un algoritmo no consiste
únicamente en reducir su tiempo de ejecución, sino
también en considerar su consumo de memoria.

Identifiqué que almacenar información sobre los
clientes permite evitar búsquedas y comparaciones
repetidas, utilizando estructuras como Map o Set.

### Conclusión

clientesRecurrentes representa el mayor riesgo de
rendimiento del motor de analítica.

Su optimización será la prioridad de la siguiente
versión.

### Revisión entre compañeros

Observación:

El compañero recomienda indicar el número de
ejecuciones utilizadas para obtener las métricas
de cada tabla y sugiere incorporar gráficos como
una posible mejora visual del informe.

Respuesta:

Se agregó a la metodología el número de ejecuciones
por medición, aclarando que los tiempos registrados
corresponden a ejecuciones individuales y no a
promedios.

Los gráficos se consideran una mejora opcional,
ya que las tablas actuales permiten interpretar
los resultados y cumplen los requisitos del reto.

## MiniReto 9 — Clientes recurrentes en tiempo lineal

### 1. Entender el problema

- Entrada: arreglo de objetos que representan ventas.
- Salida: arreglo de identificadores únicos de clientes que realizaron dos o más compras.
- Restricción: procesar 100.000 ventas en menos de un segundo.
- El orden de los clientes retornados puede variar.

### 2. Ejemplos y casos borde

| Clientes de entrada | Resultado esperado |
|---|---|
| [] | [] |
| [C01] | [] |
| [C01, C02] | [] |
| [C01, C01] | [C01] |
| [C01, C01, C01] | [C01] |
| [C01, C02, C01, C02] | [C01, C02] |

### 3. Fuerza bruta

La implementación original utiliza dos ciclos anidados para comparar clientes y el método `includes()` para evitar duplicados.

Su complejidad temporal puede alcanzar O(n³) en el peor caso, aunque con los datos generados presenta un comportamiento aproximadamente cuadrático.

El principal problema es la repetición innecesaria de búsquedas y comparaciones.

### 4. Optimización

Se plantearon dos alternativas:

- Set: almacenar los clientes vistos y los recurrentes en dos estructuras independientes.
- Map: almacenar cada cliente como clave y su cantidad de compras como valor.

Estas estructuras permiten realizar consultas en tiempo constante esperado, evitando recorrer repetidamente los arreglos.

### 5. Implementación

Se implementaron tres funciones en `src/analitica.js`:

- `clientesRecurrentesSet(ventas)`
- `comprasPorCliente(ventas)`
- `clientesRecurrentesMap(ventas)`

Las versiones optimizadas tienen una complejidad temporal esperada O(n) y espacial O(n) en el peor caso.

### 6. Pruebas y mediciones

Se verificaron las tres implementaciones utilizando los mismos conjuntos de ventas.

| Conjunto | Original vs. Set | Original vs. Map |
|---|---|---|
| 12 ventas | true | true |
| 5.000 ventas | true | true |

Para comparar los resultados se utilizó `sort()` y `JSON.stringify()`, evitando diferencias de orden y comparaciones por referencia.

#### Tabla de rendimiento

Todos los tiempos están expresados en milisegundos.

| Ventas | Original | Set | Map |
|---:|---:|---:|---:|
| 1.000 | 10.125 | 0.508 | 0.750 |
| 10.000 | 437.115 | 2.970 | 3.306 |
| 100.000 | 119288* | 56.672 | 37.068 |

*La medición de la versión original con 100.000 ventas corresponde al MiniReto 6. No se repitió debido a su elevado tiempo de ejecución.*

Se realizó una ejecución por algoritmo y tamaño de entrada.

#### Factores de crecimiento

| Incremento de ventas | Original | Set | Map |
|---|---:|---:|---:|
| 1.000 a 10.000 | 43.17 | 5.85 | 4.41 |
| 10.000 a 100.000 | No medido | 19.08 | 11.21 |

Los resultados muestran un crecimiento considerablemente menor en las versiones optimizadas, coherente con su complejidad temporal esperada O(n).

#### Intercambio entre tiempo y memoria

Las implementaciones optimizadas utilizan memoria adicional para almacenar información sobre los clientes y evitar búsquedas repetitivas.

La versión original utiliza O(1) de memoria auxiliar sin contar el arreglo de salida, mientras que las versiones Set y Map pueden utilizar O(n).

Este intercambio permite reducir considerablemente el tiempo de ejecución.

#### Decisión técnica

La elección entre Set y Map depende de las restricciones técnicas y las reglas de negocio.

Set resulta adecuado cuando únicamente necesitamos identificar clientes recurrentes. Map resulta más conveniente cuando también necesitamos consultar la cantidad de compras de cada cliente o reutilizar esa información en futuros análisis.

No se realizaron mediciones de consumo de memoria, por lo que no se puede determinar cuál implementación consume menos memoria real.

#### Conclusión

Ambas implementaciones optimizadas cumplen el requisito de procesar 100.000 ventas en menos de un segundo.

Se comprobó que elegir una estructura de datos adecuada puede mejorar significativamente el rendimiento de un algoritmo sin modificar el lenguaje de programación.

## MiniReto 10 — Combos de regalo y frecuencias

### Objetivo

Resolver problemas de complementos y conteo de frecuencias utilizando estructuras clave–valor para conseguir una complejidad temporal lineal esperada.

### Implementaciones

- `comboRegalo()`: búsqueda de dos productos mediante fuerza bruta.
- `comboRegaloMap()`: búsqueda optimizada mediante complementos y Map.
- `productoEstrellaPorCiudad()`: agrupación y conteo de productos mediante Maps anidados.
- `primerClienteUnico()`: búsqueda del primer cliente con una única compra, reutilizando `comprasPorCliente()`.

### Tabla de traza: combo de $87.000

| Iteración | Precio actual | Complemento | ¿Existe en Map? | Acción |
|---|---:|---:|---|---|
| 1 | 26000 | 61000 | No | Guardar producto |
| 2 | 42000 | 45000 | No | Guardar producto |
| 3 | 45000 | 42000 | Sí | Retornar combinación |

### Pruebas de combos

| Valor | Resultado | Estado |
|---|---|---|
| 87000 | Huila 500 g + Sierra 500 g | Correcto |
| 61000 | Nariño 250 g + Taza de cerámica | Correcto |
| 10000 | null | Correcto |
| Catálogo vacío | null | Correcto |

Ambas implementaciones devolvieron los resultados esperados.

### Producto estrella por ciudad

| Ciudad | Producto ganador | Frecuencia |
|---|---|---:|
| Medellín | Origen Huila 500 g | 2 |
| Bogotá | Origen Nariño 250 g | 3 |
| Cali | Prensa francesa | 1 |
| Pereira | Origen Huila 500 g | 1 |

**Decisiones:**

- Normalizar los nombres de las ciudades.
- Contar apariciones en los registros, no unidades vendidas.
- Incluir los registros con cantidad cero, dado que se cuentan apariciones.
- En caso de empate, seleccionar el primer producto registrado mediante el orden de inserción del Map y el operador `>`.
- Retornar un objeto vacío cuando no existan ventas.

### Primer cliente único

| Caso | Resultado | Estado |
|---|---|---|
| Ventas originales | C04 | Correcto |
| Arreglo vacío | null | Correcto |
| Todos los clientes recurrentes | null | Correcto |

### Análisis de complejidad

| Función | Tiempo | Espacio |
|---|---|---|
| comboRegalo | O(n²) | O(1) |
| comboRegaloMap | O(n) esperado | O(n) |
| productoEstrellaPorCiudad | O(n) esperado | O(n) |
| primerClienteUnico | O(n) esperado | O(n) |

### Justificación

- Fuerza bruta: compara pares de productos mediante bucles anidados.
- Complementos: utiliza un Map para consultar precios previamente registrados en una sola pasada.
- Producto estrella: agrupa las ventas y posteriormente recorre los productos de cada ciudad. Los bucles anidados no generan una complejidad cuadrática porque cada Map interno contiene únicamente los productos de su ciudad.
- Cliente único: realiza como máximo dos recorridos lineales y utiliza un Map de frecuencias.

### Aprendizajes

- Búsqueda de complementos mediante Map.
- Conteo de frecuencias.
- Maps anidados y referencias a objetos.
- Reutilización de funciones.
- Resolución de empates.
- Diferencia entre bucles anidados lineales y cuadráticos.

### Conclusión

Las estructuras clave–valor permiten evitar búsquedas repetitivas, reduciendo la complejidad temporal a cambio de utilizar memoria adicional.

## MiniReto 11 — La mejor racha y el presupuesto exacto

### Objetivo

Aplicar las técnicas de ventana deslizante y dos punteros para reducir el trabajo repetido en la búsqueda de resultados.

### Ventana deslizante (Sliding Window)

Se implementaron dos versiones para encontrar los k días consecutivos con mayores ingresos:

- `mejorSemanaBruta()`: calcula cada ventana desde cero mediante ciclos anidados.
- `mejorSemana()`: calcula la primera ventana y reutiliza su suma, agregando el elemento nuevo y restando el más antiguo.

La variable `k` representa la cantidad de días consecutivos que debe contener cada ventana.

#### Traza de las primeras tres ventanas de septiembre

| Ventana | Días | Operación | Total |
|---|---|---|---:|
| 1 | 1–7 | 320 + 410 + 280 + 390 + 510 + 620 + 700 | 3230 |
| 2 | 2–8 | 3230 + 300 − 320 | 3210 |
| 3 | 3–9 | 3210 + 290 − 410 | 3090 |

Representación de los desplazamientos:

```text
[320 410 280 390 510 620 700] 300 290
 320 [410 280 390 510 620 700 300] 290
 320 410 [280 390 510 620 700 300 290]
```

El mejor periodo de septiembre comienza el día 24 y termina el día 30, con ingresos de $3.670.000 COP.

### Pruebas de rendimiento

Se utilizaron los mismos 100.000 valores aleatorios para ambas funciones, con una ventana de siete días.

| Ejecución | Fuerza bruta | Ventana deslizante | Resultados iguales |
|---|---:|---:|---|
| 1 | 4,662 ms | 3,596 ms | Sí |
| 2 | 4,124 ms | 3,169 ms | Sí |
| 3 | 4,120 ms | 2,650 ms | Sí |
| Promedio | 4,302 ms | 3,138 ms | — |

La versión optimizada redujo aproximadamente un 27 % el tiempo promedio de estas tres ejecuciones.

Ambas versiones retornaron `null` cuando k era mayor que la longitud del arreglo.

### Dos punteros (Two Pointers)

La función `parMasCercano()` busca dos productos cuya suma sea lo más cercana posible al presupuesto sin superarlo.

Primero se ordena una copia del catálogo de menor a mayor. Posteriormente, se utilizan dos punteros:

- Si la suma supera el presupuesto, se disminuye el puntero derecho.
- Si la suma es inferior al presupuesto, se aumenta el puntero izquierdo.
- Si la suma es exacta, se retorna inmediatamente el resultado.

El recorrido termina cuando los punteros se encuentran, evitando seleccionar el mismo elemento dos veces.

#### Traza con presupuesto de $100.000 COP

| Izquierda | Derecha | Precio izquierdo | Precio derecho | Suma | Acción | Mejor suma |
|---:|---:|---:|---:|---:|---|---:|
| 0 | 7 | 18000 | 120000 | 138000 | derecha-- | — |
| 0 | 6 | 18000 | 95000 | 113000 | derecha-- | — |
| 0 | 5 | 18000 | 79000 | 97000 | izquierda++ | 97000 |
| 1 | 5 | 26000 | 79000 | 105000 | derecha-- | 97000 |
| 1 | 4 | 26000 | 45000 | 71000 | izquierda++ | 97000 |
| 2 | 4 | 35000 | 45000 | 80000 | izquierda++ | 97000 |
| 3 | 4 | 42000 | 45000 | 87000 | izquierda++ | 97000 |
| 4 | 4 | — | — | — | Fin del ciclo | 97000 |

### Resultados de las pruebas

| Presupuesto | Productos | Resultado |
|---:|---|---:|
| $100.000 | Filtros de papel x100 y Origen Huila 1 kg | $97.000 |
| $140.000 | Origen Sierra 500 g y Prensa francesa | $140.000 |
| $40.000 | Sin combinación posible | null |
| Catálogo vacío | Sin productos | null |

### Complejidad algorítmica

| Función | Temporal | Espacial | Justificación |
|---|---|---|---|
| mejorSemanaBruta | O(n × k) | O(1) | Calcula cada ventana desde cero. |
| mejorSemana | O(n) | O(1) | Reutiliza la suma anterior sin crear arreglos adicionales. |
| parMasCercano | O(n log n) | O(n) | Ordena una copia del catálogo y realiza un recorrido lineal con dos punteros. |

Cuando k permanece fijo, la fuerza bruta también se clasifica como O(n), aunque realiza más operaciones.

En `parMasCercano()`, el recorrido de los punteros es O(n), pero el ordenamiento domina la complejidad temporal total.

### Conclusión

La ventana deslizante evita recalcular valores que ya fueron procesados. La técnica de dos punteros aprovecha el orden de los datos para descartar combinaciones innecesarias.

Ambas estrategias permiten mejorar la eficiencia del motor sin modificar los datos originales.

## MiniReto 12 — Rendimiento del motor v1.0

### Comparación histórica de reportes

Se recuperó la versión v0.1 desde el commit `989ae8b` mediante Git, utilizando una carpeta temporal para conservar intacta la versión actual.

Para cada tamaño se generó un único conjunto de ventas, compartido por ambas versiones mediante `require.cache`.

| Registros | Reporte v0.1 | Reporte v1.0 | Diferencia |
|---:|---:|---:|---:|
| 10.000 | 68.415 ms | 93.538 ms | 25.123 ms |
| 100.000 | 151.993 ms | 258.406 ms | 106.413 ms |

La versión v1.0 presenta un tiempo de ejecución superior debido a la incorporación de nuevas funcionalidades. Por tanto, esta comparación histórica no representa una comparación de cargas de trabajo equivalentes.

### Tiempo de ejecución completo

Se utilizó el comando `time` para medir la ejecución completa del programa, incluyendo el arranque de Node.js, la generación de datos y la presentación del reporte.

| Registros | Tiempo interno | Tiempo real |
|---:|---:|---:|
| 10.000 | 99.978 ms | 0.27 s |
| 100.000 | 299.949 ms | 0.57 s |

El motor cumple el requisito de procesar 100.000 ventas en menos de cinco segundos, utilizando únicamente el 11.4 % del tiempo máximo permitido en la ejecución medida.

### Evidencia de optimización de algoritmos

Resultados obtenidos durante el MiniReto 9 con 10.000 ventas:

| Algoritmo | Tiempo |
|---|---:|
| Clientes recurrentes original | 437.115 ms |
| Clientes recurrentes con Set | 2.970 ms |
| Clientes recurrentes con Map | 3.306 ms |

La implementación con Set reduce el tiempo de ejecución aproximadamente un 99.32 % respecto al algoritmo original.

### Complejidad de las nuevas funciones

| Función | Tiempo | Espacio auxiliar |
|---|---|---|
| clientesRecurrentesSet | O(n) esperado | O(n) |
| comprasPorCliente | O(n) esperado | O(n) |
| clientesRecurrentesMap | O(n) esperado | O(n) |
| productoEstrellaPorCiudad | O(n) esperado | O(n) |
| comboRegaloMap | O(m) esperado | O(m) |
| primerClienteUnico | O(n) esperado | O(n) |
| mejorSemana | O(d) | O(1) |
| parMasCercano | O(m log m) | O(m) |
| Agrupación de ventas diarias | O(n) | O(1) |

Donde:

- n: cantidad de ventas.
- m: cantidad de productos del catálogo.
- d: cantidad de días analizados.

La agrupación diaria utiliza espacio constante porque septiembre contiene exactamente 30 días. Las complejidades de Set y Map consideran tiempos de acceso esperados constantes.

La complejidad de `parMasCercano` está dominada por el ordenamiento del catálogo en Node.js.

### Metodología y limitaciones

- Entorno: Kali Linux.
- Node.js: v20.19.5.
- Una ejecución por versión y tamaño en la comparación histórica.
- La comparación histórica excluye la generación de datos y el arranque de Node.js.
- Los datos generados son idénticos para ambas versiones dentro de cada comparación.
- Los algoritmos de fuerza bruta se conservan con fines educativos y comparativos, pero no se ejecutan en el reporte final.

### Conclusión

El motor Café Origen v1.0 amplía las capacidades de análisis comercial mediante estructuras de datos y estrategias algorítmicas eficientes, incluyendo Set, Map, tablas de frecuencias, sliding window y two pointers.

El reporte final evita los algoritmos cuadráticos y cúbicos de las implementaciones originales y cumple el objetivo de rendimiento establecido para 100.000 registros.

## Uso de inteligencia artificial durante el proyecto

Durante el desarrollo del proyecto Café Origen utilicé ChatGPT como herramienta de apoyo técnico y de aprendizaje, con el objetivo de fortalecer mis conocimientos en JavaScript, estructuras de datos y complejidad algorítmica.

### ¿Cómo utilicé la IA?

- **Comprensión de conceptos:** solicité explicaciones sobre arreglos, métodos de JavaScript, notación Big O, complejidad temporal y espacial, Set, Map, Sliding Window y Two Pointers.
- **Generación de código:** utilicé la IA para obtener propuestas de implementación, ejemplos de código y alternativas de solución para los diferentes retos.
- **Análisis de algoritmos:** trabajé con tablas de traza, simulaciones de iteraciones y explicaciones paso a paso para comprender el comportamiento de los algoritmos.
- **Depuración:** compartí errores encontrados durante la ejecución del código para identificar sus causas y posibles soluciones.
- **Evaluación del aprendizaje:** respondí preguntas de comprensión planteadas por la IA para identificar vacíos en mis conocimientos y reforzar los conceptos que presentaban mayor dificultad.
- **Medición del rendimiento:** recibí orientación para diseñar pruebas, comparar algoritmos y analizar los resultados obtenidos mediante ejecuciones reales en mi computador.
- **Documentación:** utilicé la IA como apoyo para organizar y redactar el README, el informe de rendimiento y la bitácora del proyecto.

### Metodología de aprendizaje

Durante el proyecto implementé una metodología de aprendizaje asistido basada en los siguientes pasos:

1. Comprender el problema y su objetivo.
2. Analizar la lógica de la solución propuesta.
3. Leer y estudiar el código.
4. Identificar y resolver dudas.
5. Ejecutar pruebas y verificar los resultados.
6. Responder preguntas de comprensión.
7. Documentar los aprendizajes obtenidos.

Debido al tiempo disponible y al avance de los retos, en algunas actividades utilicé implementaciones completas proporcionadas por la IA, priorizando su comprensión, análisis y verificación sobre la construcción autónoma desde cero.

### Reflexión personal

El uso de inteligencia artificial me permitió avanzar en el proyecto y comprender conceptos que inicialmente me resultaban complejos, especialmente la notación Big O, las ventanas deslizantes y la técnica de dos punteros.

También identifiqué que comprender una solución existente no equivale necesariamente a ser capaz de desarrollarla de manera autónoma. Por esta razón, reconozco la necesidad de continuar practicando estos algoritmos sin asistencia para consolidar mis conocimientos.

La IA fue una herramienta de acompañamiento durante el proceso, pero las pruebas, mediciones y verificaciones del proyecto se realizaron mediante ejecuciones reales en mi entorno de desarrollo.

Mi objetivo a futuro es reducir progresivamente la dependencia de la IA para generar soluciones completas y utilizarla principalmente como herramienta de consulta, revisión y retroalimentación técnica.

## MiniReto 12 — Integración y lanzamiento de Café Origen v1.0

### Objetivo

Integrar las funcionalidades desarrolladas durante los 12 MiniRetos en un motor de analítica comercial eficiente, documentado y capaz de procesar grandes volúmenes de datos.

### Resumen de los 12 MiniRetos

| MiniReto | Actividad desarrollada | Aprendizaje principal |
|---|---|---|
| 1 | Exploración de datos, diccionario de datos y casos borde. | Arreglos, objetos y comprensión de los datos. |
| 2 | Implementación de funciones de analítica mediante ciclos. | Recorridos, acumuladores, contadores y condicionales. |
| 3 | Implementación de funciones mediante métodos de arreglos. | Map, Filter, Reduce y agrupación de información. |
| 4 | Construcción del reporte comercial v0.1. | Modularización, depuración y presentación de resultados. |
| 5 | Generación de ventas sintéticas y conteo de operaciones. | Introducción a la complejidad algorítmica y Big O. |
| 6 | Medición y análisis del algoritmo de clientes recurrentes. | Crecimiento del tiempo de ejecución y problemas de escalabilidad. |
| 7 | Optimización de recorridos y estructuras intermedias. | Complejidad temporal, espacial y procesamiento en una sola pasada. |
| 8 | Elaboración del informe de rendimiento v0.2 y revisión entre compañeros. | Documentación técnica, mediciones y retroalimentación. |
| 9 | Optimización de clientes recurrentes mediante Set y Map. | Búsquedas eficientes y eliminación de ciclos anidados. |
| 10 | Implementación de combos, productos estrella y selección de clientes. | Tablas de frecuencias y búsqueda de complementos. |
| 11 | Implementación de Sliding Window y Two Pointers. | Optimización de problemas sobre secuencias y arreglos ordenados. |
| 12 | Integración del motor v1.0, argumentos de consola y pruebas finales. | Integración de algoritmos, rendimiento y documentación de producto. |

### Estrategias algorítmicas aprendidas

| Estrategia | Aplicación | Beneficio |
|---|---|---|
| Recorrido lineal | Cálculo de ingresos y unidades. | Procesamiento en O(n). |
| Acumuladores | Suma y agrupación de ventas. | Consolidación de información. |
| Una sola pasada | Cálculo de ingresos por ciudad. | Menor consumo de memoria auxiliar. |
| Set | Clientes recurrentes. | Evita comparaciones repetitivas. |
| Map | Frecuencias y combos exactos. | Búsqueda y almacenamiento eficientes. |
| Tablas de frecuencias | Producto estrella y cliente para cupón. | Identificación de ocurrencias. |
| Sliding Window | Mejor semana de ventas. | Evita recalcular ventanas completas. |
| Two Pointers | Combo más cercano al presupuesto. | Evita evaluar todas las parejas posibles después de ordenar. |

### Evolución del motor

**Versión v0.1**

- Analítica básica de ventas.
- Procesamiento de los 12 registros originales.
- Reporte comercial por consola.
- Funciones implementadas mediante ciclos y métodos de arreglos.

**Versión v0.2**

- Generación de grandes conjuntos de datos.
- Instrumentación y conteo de operaciones.
- Análisis de complejidad temporal y espacial.
- Identificación de oportunidades de optimización.
- Documentación del rendimiento.

**Versión v1.0**

- Integración de algoritmos optimizados.
- Generación de datos mediante argumentos de consola.
- Identificación de clientes recurrentes.
- Productos estrella por ciudad.
- Combos de regalo exactos y cercanos al presupuesto.
- Selección de clientes para cupones.
- Identificación de la mejor semana consecutiva.
- Documentación técnica y comercial.

### Resultados de rendimiento

| Cantidad de registros | Tiempo completo de ejecución v1.0 |
|---:|---:|
| 10.000 | 0.27 segundos |
| 100.000 | 0.57 segundos |

El motor cumple el requisito de procesar 100.000 registros en menos de cinco segundos en el entorno evaluado.

La optimización de clientes recurrentes mediante Set permitió reducir el tiempo de ejecución de 437.115 ms a 2.970 ms con 10.000 registros, equivalente a una reducción aproximada del 99.32 %.

### Dificultades durante el aprendizaje

Durante el desarrollo identifiqué dificultades relacionadas con:

- La interpretación de la notación Big O.
- La diferencia entre cantidad de operaciones y complejidad algorítmica.
- El crecimiento de los algoritmos con ciclos anidados.
- El funcionamiento interno de Set y Map.
- La actualización de valores mediante Sliding Window.
- El movimiento de los índices en Two Pointers.
- La diferencia entre las posiciones de un arreglo y los valores almacenados.
- La representación de días sin ventas para conservar la continuidad cronológica.

Para trabajar estas dificultades utilicé tablas de traza, ejemplos concretos, pruebas de escritorio, preguntas de comprensión y ejecuciones reales del código.

### Reflexión final

Durante este proyecto comprendí que desarrollar software no consiste únicamente en obtener un resultado correcto, sino también en analizar cómo se obtiene, cuánto cuesta computacionalmente y cómo se comporta cuando aumenta la cantidad de datos.

Aprendí que dos algoritmos pueden resolver el mismo problema y presentar diferencias significativas en rendimiento y consumo de memoria.

También comprendí la importancia de seleccionar estructuras de datos y estrategias algorítmicas según las características del problema, en lugar de utilizar siempre ciclos tradicionales.

Aunque logré comprender las estrategias trabajadas, todavía necesito fortalecer mi capacidad de implementarlas de manera autónoma, especialmente Sliding Window, Two Pointers y la selección de estructuras de datos.

Mi siguiente objetivo es consolidar estos conocimientos mediante ejercicios independientes, reduciendo progresivamente la asistencia de inteligencia artificial.

### Conclusión

Café Origen v1.0 representa la integración de los conocimientos adquiridos durante los 12 MiniRetos, desde el manejo básico de arreglos hasta la implementación de estrategias de optimización algorítmica.

El resultado es un motor funcional, modular, documentado y con rendimiento comprobado mediante pruebas reales.