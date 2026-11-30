// Importaciones
const ventasOriginales = require("./datos");
const { generarVentas } = require("./generador");

const {
    totalVendido,
    totalVendidoM,
    unidadesVendidas,
    unidadesVendidasM,
    ventasPorCiudad,
    ventasPorCiudadM,
    clientesRecurrentes,
    clientesRecurrentesSet,
    clientesRecurrentesMap
} = require("./analitica");

// Comparaciones 
const resultadoCiclo = totalVendido(ventasOriginales);
const resultadoMetodo = totalVendidoM(ventasOriginales);

if (resultadoCiclo === resultadoMetodo) {
    console.log("totalVendido: OK");
} else {
    console.log("totalVendido: DIF  ERENTE");
}

const unidadesCiclo = unidadesVendidas(ventasOriginales);
const unidadesMetodo = unidadesVendidasM(ventasOriginales);

if (unidadesCiclo === unidadesMetodo) {
    console.log("unidadesVendidas: OK");
} else {
    console.log("unidadesVendidas: DIFERENTE");
}

const ventasCiudadCiclo = ventasPorCiudad(ventasOriginales, "Medellín");
const ventasCiudadMetodo = ventasPorCiudadM(ventasOriginales, "Medellín");

if (ventasCiudadCiclo === ventasCiudadMetodo) {
    console.log("ventasPorCiudad: OK");
} else {
    console.log("ventasPorCiudad: DIFERENTE");
}

//Mini reto 8 - Dia 3
const ventasGeneradas = generarVentas(5000);

const resultadoOriginal = clientesRecurrentes(ventasOriginales);
const resultadoSet = clientesRecurrentesSet(ventasOriginales);
const resultadoMap = clientesRecurrentesMap(ventasOriginales);

resultadoOriginal.sort();
resultadoSet.sort();
resultadoMap.sort();

console.log(resultadoOriginal);
console.log(resultadoSet);
console.log(resultadoMap);

console.log(
    JSON.stringify(resultadoOriginal) === JSON.stringify(resultadoSet)
);

console.log(
    JSON.stringify(resultadoOriginal) === JSON.stringify(resultadoMap)
);

const resultadoOriginal5000 = clientesRecurrentes(ventasGeneradas);
const resultadoSet5000 = clientesRecurrentesSet(ventasGeneradas);
const resultadoMap5000 = clientesRecurrentesMap(ventasGeneradas);

resultadoOriginal5000.sort();
resultadoSet5000.sort();
resultadoMap5000.sort();

console.log("Verificación con 5000 ventas:");

console.log(
    JSON.stringify(resultadoOriginal5000) === JSON.stringify(resultadoSet5000)
);

console.log(
    JSON.stringify(resultadoOriginal5000) === JSON.stringify(resultadoMap5000)
);