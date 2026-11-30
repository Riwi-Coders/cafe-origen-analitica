const { generarVentas } = require("./generador");

const {
    clientesRecurrentes,
    clientesRecurrentesSet,
    clientesRecurrentesMap
} = require("./analitica");

const tamanos = [1000, 10000, 100000];

for (const n of tamanos) {
    const ventas = generarVentas(n);

    console.log(`\n--- ${n} ventas ---`);

    // Medir fuerza bruta
    if (n <= 10000) {
        console.time(`Original - ${n}`);
        clientesRecurrentes(ventas);
        console.timeEnd(`Original - ${n}`);
    }

    // Medir Set
    console.time(`Set - ${n}`);
    clientesRecurrentesSet(ventas);
    console.timeEnd(`Set - ${n}`);

    // Medir Map
    console.time(`Map - ${n}`);
    clientesRecurrentesMap(ventas);
    console.timeEnd(`Map - ${n}`);
}