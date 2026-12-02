
const ventasOriginales = require("./datos");
const catalogo = require("./catalogo");
const { generarVentas } = require("./generador");

const {
    totalVendido,
    unidadesVendidas,
    ticketPromedio,
    totalPorCiudad,
    unidadesPorProducto,
    topProductosPorValor,
    ventasDelDia,
    clientesRecurrentesSet,
    productoEstrellaPorCiudad,
    comboRegaloMap,
    primerClienteUnico,
    mejorSemana,
    parMasCercano
} = require("./analitica");

// Selección de los datos

const cantidad = process.argv[2];

let ventas;

if (cantidad === undefined) {
    ventas = ventasOriginales;
} else {
    const n = Number(cantidad);

    if (!Number.isSafeInteger(n) || n <= 0) {
        console.log("Ingresa una cantidad entera positiva.");
        process.exit(1);
    }

    ventas = generarVentas(n);
}

// Función auxiliar para formatear dinero

function formatoCOP(valor) {
    return `$${valor.toLocaleString("es-CO", {
        maximumFractionDigits: 2
    })} COP`;
}

// Inicio del reporte

console.time("Tiempo total del reporte");

console.log("==================================");
console.log("       CAFÉ ORIGEN — v1.0         ");
console.log("==================================");

console.log("Registros analizados:", ventas.length);
console.log("Origen:", cantidad === undefined
    ? "Datos originales"
    : "Datos generados");

// RESUMEN GENERAL

console.log("\n--- RESUMEN GENERAL ---");

console.log("Total vendido:", formatoCOP(totalVendido(ventas)));
console.log("Unidades vendidas:", unidadesVendidas(ventas));

const promedio = ticketPromedio(ventas);

console.log("Ticket promedio:", promedio === null
    ? "No hay ventas efectivas"
    : formatoCOP(promedio));

// VENTAS POR CIUDAD

console.log("\n--- VENTAS POR CIUDAD ---");

const ciudades = totalPorCiudad(ventas);
const ciudadesFormateadas = {};

for (const ciudad in ciudades) {
    ciudadesFormateadas[ciudad] = formatoCOP(ciudades[ciudad]);
}

console.table(ciudadesFormateadas);

// UNIDADES POR PRODUCTO

console.log("\n--- UNIDADES POR PRODUCTO ---");

console.table(unidadesPorProducto(ventas));

// TOP 3 PRODUCTOS

console.log("\n--- TOP 3 PRODUCTOS POR INGRESOS ---");

const top3 = topProductosPorValor(ventas, 3);

const top3Formateado = top3.map((producto) => {
    return {
        Producto: producto[0],
        Ingresos: formatoCOP(producto[1])
    };
});

console.table(top3Formateado);

// RESUMEN POR FECHA

function mostrarResumenDia(fecha) {
    console.log(`\n--- RESUMEN DEL DÍA ${fecha} ---`);

    const ventasDia = ventasDelDia(ventas, fecha);

    console.log("Total vendido:", formatoCOP(totalVendido(ventasDia)));
    console.log("Unidades vendidas:", unidadesVendidas(ventasDia));

    const promedioDia = ticketPromedio(ventasDia);

    console.log("Ticket promedio:", promedioDia === null
        ? "No hay ventas efectivas"
        : formatoCOP(promedioDia));
}

mostrarResumenDia("2026-09-01");
mostrarResumenDia("2026-01-01");

// CLIENTES RECURRENTES

console.log("\n--- CLIENTES RECURRENTES ---");

const recurrentes = clientesRecurrentesSet(ventas);

console.log("Cantidad de clientes recurrentes:", recurrentes.length);
console.log("Primeros 10 clientes:", recurrentes.slice(0, 10));

// PRODUCTO ESTRELLA POR CIUDAD

console.log("\n--- PRODUCTO ESTRELLA POR CIUDAD ---");

console.table(productoEstrellaPorCiudad(ventas));

// COMBO DE REGALO

console.log("\n--- COMBO DE REGALO SUGERIDO ---");

const presupuestoRegalo = 87000;

console.log("Presupuesto:", formatoCOP(presupuestoRegalo));
console.log(comboRegaloMap(catalogo, presupuestoRegalo));

// CLIENTE PARA CUPÓN

console.log("\n--- CLIENTE PARA CUPÓN ---");

const clienteCupon = primerClienteUnico(ventas);

console.log(clienteCupon === null
    ? "No hay clientes con una sola compra"
    : clienteCupon);

// MEJOR SEMANA

console.log("\n--- MEJOR SEMANA DE SEPTIEMBRE ---");

const ventasDiarias = new Array(30).fill(0);

for (const venta of ventas) {
    if (venta.fecha.startsWith("2026-09-")) {
        const dia = Number(venta.fecha.slice(-2));

        ventasDiarias[dia - 1] += venta.cantidad * venta.precio;
    }
}

const semana = mejorSemana(ventasDiarias, 7);

if (semana !== null) {
    console.log("Día de inicio:", semana.diaInicio);
    console.log("Día de finalización:", semana.diaInicio + 6);
    console.log("Ingresos:", formatoCOP(semana.totalMaximo));
}

// COMBO AJUSTADO AL PRESUPUESTO

console.log("\n--- COMBO MÁS CERCANO AL PRESUPUESTO ---");

const presupuesto = 100000;

console.log("Presupuesto:", formatoCOP(presupuesto));
console.log(parMasCercano(catalogo, presupuesto));

// Fin del reporte

console.log("\n==================================");
console.timeEnd("Tiempo total del reporte");
