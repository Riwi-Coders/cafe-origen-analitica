# Informe de rendimiento — Café Origen v0.2

## 1. Objetivo

Analizar el rendimiento temporal y espacial del motor de
analítica de Café Origen, utilizando mediciones reales para
identificar los algoritmos que requieren optimización.

## 2. Metodología

- Entorno de ejecución: Node.js v20.19.5.
- Tamaño de entrada: 10.000 ventas.
- Datos generados mediante generarVentas().
- Tiempo medido mediante performance.now().
- Operaciones registradas mediante contadores.
- Se excluye la generación de datos del tiempo medido.
- Número de ejecuciones por función y tamaño de entrada:
  una por cada medición registrada.
- Los tiempos presentados son mediciones individuales,
  no promedios de múltiples ejecuciones.

### Variables

- n: cantidad de ventas.
- c: cantidad de ciudades diferentes.
- p: cantidad de productos diferentes.

## 3. Clasificación de las funciones

| Función | Qué hace | Tiempo | Espacio | Justificación | Medición (10.000 ventas) |
|---|---|---|---|---|---|
| valorVenta | Calcula el subtotal de una venta | O(1) | O(1) | Realiza una multiplicación | 0.041950 ms |
| totalVendido | Calcula los ingresos totales | O(n) | O(1) | Recorre las ventas utilizando un acumulador | 3.747055 ms |
| unidadesVendidas | Suma las unidades vendidas | O(n) | O(1) | Realiza un recorrido con un acumulador | 0.855767 ms |
| ventaMayor | Encuentra la venta de mayor valor | O(n) | O(1) | Compara las ventas y conserva una referencia | 1.176817 ms |
| ticketPromedio | Calcula el promedio de ventas efectivas | O(n) | O(1) | Realiza dos recorridos lineales sin crear arreglos | 1.801725 ms |
| ventasPorCiudad | Calcula los ingresos de una ciudad | O(n) | O(1) | Recorre y acumula las ventas que coinciden | 2.314571 ms |
| totalVendidoM | Calcula los ingresos mediante métodos | O(n) | O(n) | map crea un arreglo y reduce lo recorre | 0.913617 ms |
| unidadesVendidasM | Suma las unidades mediante métodos | O(n) | O(n) | map crea un arreglo de cantidades | 1.274654 ms |
| ventasPorCiudadM | Calcula ingresos por ciudad mediante métodos | O(n) | O(n) | filter crea un arreglo de coincidencias | 2.999273 ms |
| totalPorCiudad | Agrupa los ingresos por ciudad | O(n) | O(c) | Recorre las ventas y almacena un total por ciudad | 5.901572 ms |
| unidadesPorProducto | Agrupa las unidades por producto | O(n) | O(p) | Almacena un acumulador por producto diferente | 1.463363 ms |
| topProductosPorValor | Clasifica los productos por ingresos | O(n + p log p) | O(p) | Agrupa las ventas y ordena los productos | 2.018819 ms |
| ventasDelDia | Filtra las ventas de una fecha | O(n) | O(n) | filter puede almacenar todas las ventas | 1.181297 ms |
| clientesRecurrentes | Identifica clientes con compras repetidas | O(n³) | O(n) | Dos ciclos anidados y una búsqueda con includes en el peor caso | 492.516556 ms |
| primeraVenta | Obtiene la primera venta | O(1) | O(1) | Accede directamente al índice cero | 0.148843 ms |
| totalVendidoMedido | Calcula ingresos y registra operaciones | O(n) | O(1) | Un recorrido con contador y acumulador | 10.000 operaciones |
| ventaMayorMedido | Busca la venta mayor y registra operaciones | O(n) | O(1) | Registra una visita y una comparación por venta | 20.000 operaciones |
| totalPorCiudadMedido | Agrupa ingresos y registra operaciones | O(n) | O(c) | Registra operaciones y almacena totales por ciudad | 20.000 operaciones |
| primeraVentaMedido | Obtiene la primera venta y registra operaciones | O(1) | O(1) | Acceso directo mediante índice | 1 operación |
| totalCiudadCadena | Calcula ingresos mediante map, filter, map y reduce | O(n) | O(n) | Realiza varios recorridos y crea tres arreglos | 2.829650 ms |
| totalCiudadUnaPasada | Calcula ingresos en un solo recorrido | O(n) | O(1) | Utiliza un acumulador sin crear arreglos | 1.792609 ms |

### Consideraciones

- La complejidad espacial incluye las estructuras adicionales
  y los resultados generados, pero no los datos de entrada.
- El generador utiliza cuatro ciudades y cinco productos.
  Si estos catálogos permanecen fijos, O(c) y O(p)
  equivalen a O(1).
- Con un catálogo fijo, topProductosPorValor tiene una
  complejidad temporal O(n).
- clientesRecurrentes presenta un comportamiento cercano
  a O(n²) en las mediciones anteriores, aunque su peor
  caso teórico es O(n³) debido a includes.
- Los tiempos corresponden a una ejecución individual,
  por lo que pueden variar entre mediciones.
- Los contadores registran operaciones seleccionadas,
  no todas las instrucciones ejecutadas por el procesador.

## 4. Proyección

Se estima el rendimiento del motor de analítica al aumentar
el volumen de datos de 10.000 a 1.000.000 de ventas.

Factor de crecimiento de la entrada:

1.000.000 / 10.000 = 100

Factores aplicados según la complejidad temporal:

- O(1): tiempo × 1.
- O(n): tiempo × 100.
- O(n²): tiempo × 10.000.

Las proyecciones fueron automatizadas mediante la función
proyectarTiempo(tiempo, factor) en medirRendimiento.js.

| Función | Tiempo medido (ms) | Factor | Tiempo proyectado (ms) |
|---|---:|---:|---:|
| valorVenta | 0.036009 | 1 | 0.036009 |
| totalVendido | 5.828993 | 100 | 582.8993 |
| unidadesVendidas | 0.938583 | 100 | 93.8583 |
| ventaMayor | 1.046308 | 100 | 104.6308 |
| ticketPromedio | 3.891142 | 100 | 389.1142 |
| ventasPorCiudad | 2.454623 | 100 | 245.4623 |
| totalVendidoM | 1.018024 | 100 | 101.8024 |
| unidadesVendidasM | 0.835467 | 100 | 83.5467 |
| ventasPorCiudadM | 2.177937 | 100 | 217.7937 |
| totalPorCiudad | 5.897994 | 100 | 589.7994 |
| unidadesPorProducto | 2.897484 | 100 | 289.7484 |
| topProductosPorValor | 3.370132 | 100 | 337.0132 |
| ventasDelDia | 1.661215 | 100 | 166.1215 |
| clientesRecurrentes | 511.949417 | 10000 | 5119494.17 |
| primeraVenta | 0.141078 | 1 | 0.141078 |
| totalCiudadCadena | 6.793205 | 100 | 679.3205 |
| totalCiudadUnaPasada | 1.725868 | 100 | 172.5868 |

### Proyección de funciones instrumentadas

| Función | Operaciones con 10.000 ventas | Operaciones con 1.000.000 de ventas |
|---|---:|---:|
| totalVendidoMedido | 10000 | 1000000 |
| ventaMayorMedido | 20000 | 2000000 |
| totalPorCiudadMedido | 20000 | 2000000 |
| primeraVentaMedido | 1 | 1 |

### Interpretación

La función clientesRecurrentes presenta el mayor riesgo
de rendimiento, con un tiempo estimado de aproximadamente
1 hora, 25 minutos y 19 segundos.

Las funciones lineales presentan un crecimiento
proporcional al tamaño de la entrada, mientras que
las funciones constantes mantienen una cantidad fija
de operaciones.

### Evidencia del crecimiento experimental

| Cantidad de ventas | Tiempo medido |
|---:|---:|
| 1000 | 9.951 ms |
| 2000 | 16.584 ms |
| 4000 | 62.804 ms |
| 8000 | 304.847 ms |
| 16000 | 1257 ms |

Las mediciones muestran un comportamiento cercano
al crecimiento cuadrático, especialmente en los
últimos incrementos del tamaño de entrada.

Por esta razón se utiliza O(n²) como modelo de
proyección experimental, sin descartar el peor
caso teórico O(n³).

### Limitaciones

- Las proyecciones son estimaciones, no mediciones reales
  con un millón de ventas.
- Se supone que el costo por operación permanece estable.
- Se mantiene un catálogo fijo de ciudades y productos.
- Para clientesRecurrentes se utiliza el comportamiento
  cuadrático experimental, aunque su peor caso teórico
  es O(n³).
- Las mediciones de esta sección corresponden a una
  segunda ejecución del programa.
- Las funciones instrumentadas se proyectan en operaciones,
  ya que no se registraron sus tiempos de ejecución.

## 5. Riesgos

Las funciones se clasifican de mayor a menor riesgo
considerando su complejidad temporal, espacial y las
mediciones realizadas.

| Prioridad | Riesgo | Funciones | Justificación |
|---|---|---|---|
| 1 | Crítico | clientesRecurrentes | Ciclos anidados y búsquedas repetidas mediante includes. |
| 2 | Alto | totalCiudadCadena, ventasPorCiudadM, ventasDelDia, totalVendidoM, unidadesVendidasM | Crecimiento lineal del tiempo y de la memoria adicional. |
| 3 | Medio | totalPorCiudad, totalPorCiudadMedido, totalVendido, totalVendidoMedido, ticketPromedio, unidadesPorProducto, topProductosPorValor, ventasPorCiudad, totalCiudadUnaPasada, ventaMayor, ventaMayorMedido, unidadesVendidas | Crecimiento lineal del tiempo con memoria adicional constante bajo un catálogo fijo. |
| 4 | Bajo | valorVenta, primeraVenta, primeraVentaMedido | Complejidad temporal y espacial constante. |

La función clientesRecurrentes debe ser la primera
en optimizarse debido a su elevado costo temporal.

Con 100.000 ventas tardó 119.288 segundos, mientras
que la predicción anterior era de 49.10 segundos.
Esto demuestra que las proyecciones no garantizan
el tiempo real de ejecución.

## 6. Plan de optimización

### Función seleccionada

clientesRecurrentes.

### ¿Qué trabajo se repite?

El algoritmo compara cada venta con las ventas
posteriores mediante dos ciclos anidados.

Además, utiliza includes para comprobar si un cliente
ya está registrado como recurrente, realizando
búsquedas adicionales sobre el arreglo.

### ¿Qué información se podría almacenar?

Se plantean dos alternativas:

1. Almacenar un contador de compras por cliente
   mediante una estructura Map.

2. Utilizar dos estructuras Set para registrar los
   clientes vistos y los clientes recurrentes.

La segunda alternativa permite identificar a un
cliente recurrente desde su segunda aparición,
sin necesidad de contar todas sus compras.

### Complejidad esperada

| Complejidad | Actual | Propuesta |
|---|---|---|
| Temporal | O(n³) peor caso | O(n) esperado |
| Espacial | O(n) | O(n) |

La propuesta utiliza memoria adicional para evitar
comparaciones y búsquedas repetidas.

Se deberá verificar que la optimización conserve
los resultados y el orden del algoritmo original.

La solución será implementada y evaluada en el
siguiente MiniReto.