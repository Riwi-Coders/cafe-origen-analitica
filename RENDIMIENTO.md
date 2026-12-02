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

## 7. MiniReto 12 — Rendimiento del motor v1.0

### 7.1. Comparación histórica de reportes

Se recuperó la versión v0.1 desde el commit `989ae8b` mediante Git, utilizando una carpeta temporal para conservar intacta la versión actual.

Para cada tamaño se generó un único conjunto de ventas, compartido por ambas versiones mediante `require.cache`.

| Registros | Reporte v0.1 | Reporte v1.0 | Diferencia |
|---:|---:|---:|---:|
| 10.000 | 68.415 ms | 93.538 ms | 25.123 ms |
| 100.000 | 151.993 ms | 258.406 ms | 106.413 ms |

La versión v1.0 incorpora seis análisis adicionales. Por tanto, esta comparación histórica no representa una comparación de cargas de trabajo equivalentes.

### 7.2. Tiempo completo de ejecución

Se utilizó el comando `time` para medir la ejecución completa del programa, incluyendo el arranque de Node.js, la generación de datos y la presentación del reporte.

| Registros | Tiempo interno | Tiempo real |
|---:|---:|---:|
| 10.000 | 99.978 ms | 0.27 s |
| 100.000 | 299.949 ms | 0.57 s |
| 100.000 — Verificación final | 312.475 ms | 0.59 s |

El motor cumple el requisito de procesar 100.000 ventas en menos de cinco segundos.

En la verificación final utilizó únicamente el 11.8 % del tiempo máximo permitido.

### 7.3. Optimización de clientes recurrentes

| Registros | Algoritmo original | Set | Map |
|---:|---:|---:|---:|
| 1.000 | 10.125 ms | 0.508 ms | 0.750 ms |
| 10.000 | 437.115 ms | 2.970 ms | 3.306 ms |
| 100.000 | 119288 ms | 56.672 ms | 37.068 ms |

Las mediciones de 100.000 registros del algoritmo original corresponden a una ejecución anterior con otro conjunto de datos generado.

Con 10.000 registros y utilizando el mismo conjunto de datos, la implementación con Set obtuvo una reducción del tiempo de ejecución del 99.32 %, siendo aproximadamente 147 veces más rápida que la implementación original.

Las verificaciones confirmaron que las implementaciones identifican los mismos clientes recurrentes, aunque el orden de aparición puede variar.

### 7.4. Complejidad de las nuevas funciones

| Función | Tiempo | Espacio auxiliar |
|---|---|---|
| clientesRecurrentesSet | O(n) esperado | O(n) |
| comprasPorCliente | O(n) esperado | O(n) |
| clientesRecurrentesMap | O(n) esperado | O(n) |
| productoEstrellaPorCiudad | O(n) esperado | O(n) |
| comboRegalo | O(m²) | O(1) |
| comboRegaloMap | O(m) esperado | O(m) |
| primerClienteUnico | O(n) esperado | O(n) |
| mejorSemanaBruta | O(d × k) | O(1) |
| mejorSemana | O(d) | O(1) |
| parMasCercano | O(m log m) | O(m) |
| Agrupación de ventas diarias | O(n) | O(1) |

Donde:

- n: cantidad de ventas.
- m: cantidad de productos del catálogo.
- d: cantidad de días analizados.
- k: tamaño de la ventana.

La agrupación diaria utiliza espacio constante porque septiembre contiene exactamente 30 días.

Las complejidades de Set y Map consideran tiempos de acceso esperados constantes.

La complejidad de `parMasCercano` está dominada por el ordenamiento del catálogo en Node.js.

La implementación de fuerza bruta de `mejorSemanaBruta` tiene complejidad O(d × k) como cota superior general. Si k permanece constante, su complejidad temporal es O(d).

### 7.5. Estrategias de optimización implementadas

| Problema | Estrategia | Beneficio |
|---|---|---|
| Clientes recurrentes | Set | Elimina ciclos anidados y búsquedas repetidas. |
| Compras por cliente | Map | Almacena frecuencias en una sola pasada. |
| Ingresos por ciudad | Una sola pasada | Reduce recorridos y arreglos intermedios. |
| Combo exacto | Map | Evita evaluar todas las parejas posibles. |
| Producto estrella | Tablas de frecuencias | Agrupa y compara ocurrencias. |
| Cliente para cupón | Map | Identifica clientes con una sola compra. |
| Mejor semana | Sliding Window | Evita recalcular cada ventana completa. |
| Combo más cercano | Two Pointers | Reduce la búsqueda de parejas después de ordenar. |

### 7.6. Metodología y limitaciones

- Sistema operativo: Kali Linux.
- Node.js: v20.19.5.
- Una ejecución por versión y tamaño en la comparación histórica.
- La comparación histórica excluye la generación de datos y el arranque de Node.js.
- Los datos generados son idénticos para ambas versiones dentro de cada comparación histórica.
- La salida del reporte se captura durante la comparación histórica.
- Los tiempos pueden variar según el hardware, los procesos activos y los datos generados.
- Las implementaciones de fuerza bruta se conservan con fines educativos y comparativos, pero no se ejecutan en el reporte final.

### 7.7. Conclusión

El motor Café Origen v1.0 amplía las capacidades de análisis comercial mediante estructuras de datos y estrategias algorítmicas eficientes.

Las optimizaciones implementadas permiten evitar algoritmos cuadráticos y cúbicos dentro del reporte principal.

Las pruebas finales confirmaron que el motor conserva los resultados esperados con los datos originales y puede procesar 100.000 registros en menos de cinco segundos en el entorno evaluado.

El objetivo de rendimiento establecido para la versión v1.0 se considera cumplido.