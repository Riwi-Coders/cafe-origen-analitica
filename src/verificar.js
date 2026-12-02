// Importaciones
const ventasOriginales = require("./datos");
const { generarVentas } = require("./generador");
const catalogo = require("./catalogo");

const {
    totalVendido,
    totalVendidoM,
    unidadesVendidas,
    unidadesVendidasM,
    ventasPorCiudad,
    ventasPorCiudadM,
    clientesRecurrentes,
    clientesRecurrentesSet,
    clientesRecurrentesMap,
    mejorSemanaBruta,
    mejorSemana,
    parMasCercano
} = require("./analitica");

//Arreglo de ventas diarias
const ventasDiarias = [
    320, 410, 280, 390, 510, 620, 700, 300, 290, 450,
    480, 530, 610, 680, 350, 330, 420, 470, 560, 640,
    710, 380, 360, 440, 500, 590, 650, 720, 400, 370
];

console.log("\n--- Rendimiento con 100.000 días ---");

const diasAleatorios = [];

for (let i = 0; i < 100000; i++) {
    diasAleatorios.push(Math.floor(Math.random() * 1000) + 1);
}

console.time("Fuerza bruta");

const resultadoBruto = mejorSemanaBruta(diasAleatorios, 7);

console.timeEnd("Fuerza bruta");

console.time("Ventana deslizante");

const resultadoOptimizado = mejorSemana(diasAleatorios, 7);

console.timeEnd("Ventana deslizante");

console.log("Fuerza bruta:", resultadoBruto);
console.log("Ventana deslizante:", resultadoOptimizado);

console.log(
    "Resultados iguales:",
    JSON.stringify(resultadoBruto) === JSON.stringify(resultadoOptimizado)
);

//
console.log("---Mejor Semana de Septiembre---");

const semanaBruta = mejorSemanaBruta(ventasDiarias, 7);
const semanaOptimizada = mejorSemana(ventasDiarias, 7);

console.log("Fuerza bruta:", semanaBruta);
console.log("Ventana deslizante:", semanaOptimizada);

console.log(
    "Resultados iguales:",
    JSON.stringify(semanaBruta) ===
    JSON.stringify(semanaOptimizada)
);

console.log("---Ventana mayor que el arreglo---");
console.log(mejorSemanaBruta(ventasDiarias, 31));
console.log(mejorSemana(ventasDiarias, 31));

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

console.log("\n--- Par más cercano al presupuesto ---");

for (const presupuesto of [100000, 140000, 40000]) {
    console.log("Presupuesto:", presupuesto);
    console.log(parMasCercano(catalogo, presupuesto));
}

console.log("--- Catálogo vacío ---");
console.log(parMasCercano([], 100000));