const { generarVentas } = require("./generador");

const {
totalCiudadCadena,
totalCiudadUnaPasada
} = require("./analitica")

const ventas = generarVentas(10000)

const funcion1 = totalCiudadCadena(ventas, "medellín")
const funcion2 = totalCiudadUnaPasada(ventas, "medellín")

console.log(funcion1 === funcion2); 
