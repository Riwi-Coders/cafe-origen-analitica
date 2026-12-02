# Café Origen — Motor de Analítica v1.0

Motor de analítica comercial desarrollado en JavaScript y Node.js como parte del programa de formación en desarrollo de software de RIWI.

El proyecto transforma registros de ventas en información útil para la toma de decisiones comerciales mediante algoritmos eficientes, estructuras de datos y técnicas de optimización.

## Objetivo

Construir un motor de analítica capaz de procesar grandes volúmenes de ventas, responder preguntas de negocio y generar reportes por consola, manteniendo un rendimiento eficiente y escalable.

## Tecnologías

- JavaScript (ES6+).
- Node.js.
- Git y GitHub.
- Markdown para documentación técnica.

El proyecto no requiere dependencias externas.

## Instalación

Requisitos:

- Node.js. Versión utilizada durante el desarrollo: v20.19.5.
- Git.

Clonar el repositorio:

```bash
git clone https://github.com/Riwi-Coders/cafe-origen-analitica.git
cd cafe-origen-analitica
```

## Ejecución

### Reporte con los datos originales

```bash
node src/reporte.js
```

Analiza los 12 registros originales de Café Origen.

### Reporte con datos generados

```bash
node src/reporte.js 10000
```

```bash
node src/reporte.js 100000
```

El argumento recibido mediante `process.argv` determina la cantidad de ventas que se generarán y analizarán.

El programa valida que la cantidad ingresada sea un número entero positivo y seguro.

### Verificación de funciones

```bash
node src/verificar.js
```

Permite comprobar los resultados de diferentes implementaciones y evaluar casos borde.

### Pruebas de rendimiento

```bash
node src/medir.js
node src/medirRecurrentes.js
node src/medirRendimiento.js
```

Para medir el tiempo completo de ejecución en Linux:

```bash
time node src/reporte.js 100000
```

## Preguntas de negocio

El motor permite responder las siguientes preguntas:

| Pregunta | Función |
|---|---|
| ¿Cuánto dinero se ha vendido? | `totalVendido()` |
| ¿Cuántas unidades se han vendido? | `unidadesVendidas()` |
| ¿Cuál es la venta de mayor valor? | `ventaMayor()` |
| ¿Cuál es el ticket promedio? | `ticketPromedio()` |
| ¿Cuánto dinero se vende por ciudad? | `totalPorCiudad()` |
| ¿Cuántas unidades se venden por producto? | `unidadesPorProducto()` |
| ¿Cuáles son los productos con mayores ingresos? | `topProductosPorValor()` |
| ¿Cuáles son las ventas de una fecha específica? | `ventasDelDia()` |
| ¿Qué clientes han comprado más de una vez? | `clientesRecurrentesSet()` |
| ¿Cuál es el producto más frecuente por ciudad? | `productoEstrellaPorCiudad()` |
| ¿Qué combinación de productos coincide exactamente con un presupuesto? | `comboRegaloMap()` |
| ¿Cuál es el primer cliente con una sola compra? | `primerClienteUnico()` |
| ¿Cuáles fueron los siete días consecutivos con mayores ingresos? | `mejorSemana()` |
| ¿Qué combinación de productos se acerca más a un presupuesto sin superarlo? | `parMasCercano()` |

La función `ventaMayor()` está disponible en el motor de analítica, aunque no se presenta directamente en el reporte principal.

## Estructuras de datos y estrategias algorítmicas

| Estrategia | Aplicación |
|---|---|
| Arreglos | Almacenamiento y recorrido de ventas. |
| Objetos | Agrupación de ingresos y unidades. |
| Map, Filter y Reduce | Transformación, filtrado y acumulación de datos. |
| Set | Identificación eficiente de clientes recurrentes. |
| Map | Búsqueda de complementos y conteo de frecuencias. |
| Una sola pasada | Reducción de recorridos y estructuras intermedias. |
| Sliding Window | Identificación del mejor periodo consecutivo de ventas. |
| Two Pointers | Búsqueda de combinaciones cercanas a un presupuesto. |
| Ordenamiento | Clasificación de productos y preparación de búsquedas. |

## Complejidad algorítmica

| Función | Tiempo | Espacio auxiliar |
|---|---|---|
| `totalVendido()` | O(n) | O(1) |
| `totalPorCiudad()` | O(n) | O(c) |
| `clientesRecurrentesSet()` | O(n) esperado | O(n) |
| `comprasPorCliente()` | O(n) esperado | O(n) |
| `productoEstrellaPorCiudad()` | O(n) esperado | O(n) |
| `comboRegaloMap()` | O(m) esperado | O(m) |
| `primerClienteUnico()` | O(n) esperado | O(n) |
| `mejorSemana()` | O(d) | O(1) |
| `parMasCercano()` | O(m log m) | O(m) |

Donde:

- n: cantidad de ventas.
- m: cantidad de productos del catálogo.
- c: cantidad de ciudades diferentes.
- d: cantidad de días analizados.

Las complejidades de Set y Map consideran tiempos de acceso esperados constantes.

El reporte principal utiliza las implementaciones optimizadas. Las versiones de fuerza bruta se conservan con fines educativos y comparativos.

## Resultados con los datos originales

| Indicador | Resultado |
|---|---|
| Registros analizados | 12 |
| Total vendido | $985.000 COP |
| Unidades vendidas | 21 |
| Venta de mayor valor | $168.000 COP |
| Ticket promedio | $89.545,45 COP |
| Ciudad con mayores ingresos | Medellín — $356.000 COP |
| Producto con mayores ingresos | Origen Huila 500 g — $294.000 COP |
| Clientes recurrentes | 3 |
| Cliente candidato para cupón | C04 |
| Mejor semana | Del 1 al 7 de septiembre |
| Ingresos de la mejor semana | $985.000 COP |
| Combo exacto para $87.000 | $87.000 COP |
| Combo más cercano a $100.000 | $97.000 COP |

## Rendimiento

Las siguientes mediciones fueron obtenidas mediante ejecuciones reales en Kali Linux con Node.js v20.19.5.

### Comparación histórica

| Registros | v0.1 | v1.0 |
|---:|---:|---:|
| 10.000 | 68.415 ms | 93.538 ms |
| 100.000 | 151.993 ms | 258.406 ms |

Ambas versiones recibieron los mismos datos para cada tamaño. La v1.0 incorpora funcionalidades adicionales, por lo que las cargas de trabajo no son equivalentes.

### Tiempo completo de ejecución

| Registros | Tiempo real |
|---:|---:|
| 10.000 | 0.27 segundos |
| 100.000 | 0.57 segundos |

El motor cumple el objetivo de procesar 100.000 registros en menos de cinco segundos en el entorno evaluado.

### Optimización de clientes recurrentes

Mediciones realizadas con 10.000 ventas:

| Implementación | Tiempo |
|---|---:|
| Algoritmo original | 437.115 ms |
| Set | 2.970 ms |
| Map | 3.306 ms |

La implementación con Set obtuvo una reducción aproximada del 99.32 % en el tiempo de ejecución.

Consultar `RENDIMIENTO.md` para conocer las mediciones, metodologías, complejidades y limitaciones de las pruebas.

## Estructura del proyecto

```text
cafe-origen-analitica/
├── README.md
├── RENDIMIENTO.md
├── bitacora.md
└── src/
    ├── analitica.js
    ├── catalogo.js
    ├── datos.js
    ├── explorar.js
    ├── generador.js
    ├── medir.js
    ├── medirRecurrentes.js
    ├── medirRendimiento.js
    ├── reporte.js
    ├── verificacion.js
    └── verificar.js
```

| Archivo | Responsabilidad |
|---|---|
| `analitica.js` | Funciones y algoritmos de análisis. |
| `catalogo.js` | Catálogo de productos y precios. |
| `datos.js` | Historial original de ventas. |
| `explorar.js` | Exploración de registros. |
| `generador.js` | Generación de ventas sintéticas. |
| `medir.js` | Conteo de operaciones. |
| `medirRecurrentes.js` | Comparación de algoritmos de clientes recurrentes. |
| `medirRendimiento.js` | Medición del rendimiento de funciones. |
| `reporte.js` | Punto de entrada del reporte comercial. |
| `verificacion.js` | Comparación de estrategias de procesamiento. |
| `verificar.js` | Verificación de funciones y casos borde. |
| `RENDIMIENTO.md` | Informe técnico de rendimiento. |
| `bitacora.md` | Registro del proceso de aprendizaje. |

## Validaciones y casos borde

Durante el desarrollo se realizaron pruebas relacionadas con:

- Arreglos vacíos.
- Ventas con cantidad cero.
- Normalización de ciudades.
- Clientes repetidos.
- Fechas sin ventas.
- Presupuestos sin combinaciones válidas.
- Catálogos vacíos.
- Ventanas superiores a la cantidad de días disponibles.
- Argumentos inválidos en la ejecución del programa.

## Alcance y limitaciones

- Los datos generados son sintéticos y aleatorios.
- El análisis de la mejor semana del reporte está configurado para septiembre de 2026.
- El producto estrella se determina por frecuencia de registros, no por ingresos ni unidades vendidas.
- Los tiempos de ejecución pueden variar dependiendo del hardware y del entorno.
- El proyecto funciona mediante consola y no utiliza bases de datos ni interfaces gráficas.

## Uso de inteligencia artificial

Durante el desarrollo se utilizó ChatGPT como herramienta de aprendizaje, generación de propuestas de código, depuración, análisis de algoritmos y documentación.

Las pruebas y mediciones fueron realizadas mediante ejecuciones reales en el entorno de desarrollo.

La metodología empleada y la reflexión sobre el uso de IA se encuentran documentadas en `bitacora.md`.

## Documentación

- [Bitácora de aprendizaje](bitacora.md).
- [Informe de rendimiento](RENDIMIENTO.md).

## Estado del proyecto

**Versión: v1.0**

Motor de analítica comercial con algoritmos optimizados y capacidad comprobada para procesar 100.000 registros dentro del límite de rendimiento establecido.

Proyecto educativo desarrollado en RIWI.

