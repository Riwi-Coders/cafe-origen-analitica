const {generarVentas} = require("./generador")

const {
    valorVenta,
    totalVendido,
    unidadesVendidas,
    ventaMayor,
    ticketPromedio,
    ventasPorCiudad,
    totalVendidoM,
    unidadesVendidasM,
    ventasPorCiudadM,
    totalPorCiudad,
    unidadesPorProducto,
    topProductosPorValor,
    ventasDelDia,
    clientesRecurrentes,
    primeraVenta,
    totalVendidoMedido,
    ventaMayorMedido,
    totalPorCiudadMedido,
    primeraVentaMedido,
    totalCiudadCadena,
    totalCiudadUnaPasada
} = require("./analitica")

const ventas = generarVentas(10000)

function medirTiempo(funcion, ...datos) {
    console.log("Función recibida:", funcion);
    console.log("Tipo:", typeof funcion);

    const inicio = performance.now();

    const resultado = funcion(...datos);

    const final = performance.now();

    const tiempo = final - inicio;

    console.log(funcion.name, "Tiempo:", tiempo, "ms");

    return tiempo;
}

function proyectarTiempo(tiempo, factor) {
    return tiempo * factor;
}

console.log("Proyección:", proyectarTiempo(medirTiempo(valorVenta, ventas[0]), 1), "ms");

console.log("Proyección:", proyectarTiempo(medirTiempo(totalVendido, ventas), 100), "ms");

console.log("Proyección:", proyectarTiempo(medirTiempo(unidadesVendidas, ventas), 100), "ms");

console.log("Proyección:", proyectarTiempo(medirTiempo(ventaMayor, ventas), 100), "ms");

console.log("Proyección:", proyectarTiempo(medirTiempo(ticketPromedio, ventas), 100), "ms");

console.log("Proyección:", proyectarTiempo(medirTiempo(ventasPorCiudad, ventas, "Medellín"), 100), "ms");

console.log("Proyección:", proyectarTiempo(medirTiempo(totalVendidoM, ventas), 100), "ms");

console.log("Proyección:", proyectarTiempo(medirTiempo(unidadesVendidasM, ventas), 100), "ms");

console.log("Proyección:", proyectarTiempo(medirTiempo(ventasPorCiudadM, ventas, "Medellín"), 100), "ms");

console.log("Proyección:", proyectarTiempo(medirTiempo(totalPorCiudad, ventas), 100), "ms");

console.log("Proyección:", proyectarTiempo(medirTiempo(unidadesPorProducto, ventas), 100), "ms");

console.log("Proyección:", proyectarTiempo(medirTiempo(topProductosPorValor, ventas, 3), 100), "ms");

console.log("Proyección:", proyectarTiempo(medirTiempo(ventasDelDia, ventas, "2026-09-01"), 100), "ms");

console.log("Proyección:", proyectarTiempo(medirTiempo(clientesRecurrentes, ventas), 10000), "ms");

console.log("Proyección:", proyectarTiempo(medirTiempo(primeraVenta, ventas), 1), "ms");

console.log("Proyección:", proyectarTiempo(medirTiempo(totalCiudadCadena, ventas, "Medellín"), 100), "ms");

console.log("Proyección:", proyectarTiempo(medirTiempo(totalCiudadUnaPasada, ventas, "Medellín"), 100), "ms");