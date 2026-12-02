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