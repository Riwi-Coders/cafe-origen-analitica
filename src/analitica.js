const ventas = require("./datos");
const catalogo = require("./catalogo")

function valorVenta(venta) {
    const subtotal = venta.cantidad * venta.precio;
    return subtotal;
}

function totalVendido(ventas) {
    let total = 0;

    for (const venta of ventas) {
        total = total + valorVenta(venta);
    }

    return total;
}

function unidadesVendidas(ventas) {
    let total = 0;

    for (const venta of ventas) {
        total = total + venta.cantidad;
    }

    return total;
}

function ventaMayor(ventas) {
    if (ventas.length === 0) {
        return null;
    }

    let mayor = ventas[0];

    for (const venta of ventas) {
        if (valorVenta(venta) > valorVenta(mayor)) {
            mayor = venta;
        }
    }

    return mayor;
}

function ticketPromedio(ventas) {
    let contador = 0;

    for (const venta of ventas) {
        if (venta.cantidad > 0) {
            contador++;
        }
    }

    if (contador === 0) {
        return null;
    }

    let ticketPromedio = totalVendido(ventas) / contador;

    return ticketPromedio;
}

function ventasPorCiudad(ventas, ciudad) {
    let total = 0;
    let ciudadBuscada = ciudad.trim().toLowerCase();

    for (const venta of ventas) {
        let ciudades = venta.ciudad.trim().toLowerCase();

        if (ciudades === ciudadBuscada) {
            total = total + valorVenta(venta);
        }
    }

    return total;
}

// Funciones con metodos
function totalVendidoM(ventas) {
    const valores = ventas.map((venta) => {
        return valorVenta(venta);
    });

    const total = valores.reduce((acumulador, venta) => {
        return acumulador + venta;
    }, 0);

    return total;
}

function unidadesVendidasM(ventas) {
    const unidades = ventas.map((venta) => {
        return venta.cantidad;
    });

    const totalUnidades = unidades.reduce((acumulador, unidad) => {
        return acumulador + unidad;
    }, 0);

    return totalUnidades;
}

function ventasPorCiudadM(ventas, ciudad) {
    const ciudadBuscada = ciudad.trim().toLowerCase();

    const total = ventas
        .filter((venta) => venta.ciudad.trim().toLowerCase() === ciudadBuscada)
        .reduce((acumulador, venta) => {
            return acumulador + valorVenta(venta);
        }, 0);

    return total;
}

function totalPorCiudad(ventas) {
    const totales = ventas.reduce((acumulador, venta) => {
        const ciudadMinuscula = venta.ciudad.trim().toLowerCase();

        const ciudad = ciudadMinuscula.charAt(0).toUpperCase() + ciudadMinuscula.slice(1);

        if (acumulador[ciudad] === undefined) {
            acumulador[ciudad] = 0;
        }

        acumulador[ciudad] += valorVenta(venta);

        return acumulador;
    }, {});

    return totales;
}

function unidadesPorProducto(ventas) {
    const totales = ventas.reduce((acumulador, venta) => {
        const producto = venta.producto;

        if (acumulador[producto] === undefined){
            acumulador[producto] = 0;
        }

        acumulador[producto] += venta.cantidad;

        return acumulador;
    }, {});

    return totales;
}

function topProductosPorValor(ventas, k) {
    const topProductos = ventas.reduce((acumulador, venta) => {
        const producto = venta.producto;

        if (acumulador[producto] === undefined) {
            acumulador[producto] = 0;
        }

        acumulador[producto] += valorVenta(venta);

        return acumulador;
    }, {});

    const productos = Object.entries(topProductos);

    productos.sort((a, b) => b[1] - a[1]);

    const resultado = productos.slice(0, k);

    return resultado;
}

function ventasDelDia(ventas, fecha) {
    const ventaFecha = ventas.filter((venta) => venta.fecha === fecha);

    return ventaFecha;
}

//Funciones para mediciones

function totalVendidoMedido(ventas, contador) {
    let total = 0;

    for (const venta of ventas) {
        contador.operaciones++
        total += valorVenta(venta);
    }

    return total;
}

function ventaMayorMedido(ventas, contador) {
    if (ventas.length === 0) {
        return null;
    }

    let mayor = ventas[0];

    for (const venta of ventas) {
        contador.operaciones++

        contador.operaciones++
        if (valorVenta(venta) > valorVenta(mayor)) {
            mayor = venta;
        }
    }

    return mayor;
}

function totalPorCiudadMedido(ventas, contador) {
    const totales = ventas.reduce((acumulador, venta) => {
        contador.operaciones++

        const ciudadMinuscula = venta.ciudad.trim().toLowerCase();
        const ciudad = ciudadMinuscula.charAt(0).toUpperCase() + ciudadMinuscula.slice(1);

        contador.operaciones++
        if (acumulador[ciudad] === undefined) {
            acumulador[ciudad] = 0;
        }

        acumulador[ciudad] += valorVenta(venta);

        return acumulador;
    }, {});

    return totales;
}

function primeraVenta(ventas) {
    if (ventas.length === 0){
        return null
    }
    return ventas[0]
}

function primeraVentaMedido(ventas, contador) {
    if (ventas.length === 0){
        return null
    }

    contador.operaciones++
    return ventas[0]
}

// Funcion de Moodle
function clientesRecurrentes(ventas) {
    const recurrentes = [];

    for (let i = 0; i < ventas.length; i++) {
        for (let j = i + 1; j < ventas.length; j++) {
            if (ventas[i].cliente === ventas[j].cliente &&
                !recurrentes.includes(ventas[i].cliente)) {
                recurrentes.push(ventas[i].cliente);
            }
        }
    }

    return recurrentes;
}
    
// Mini reto 7 
function totalCiudadCadena(ventas, ciudad) {
    const ciudadNormalizada = ciudad.trim().toLowerCase();
    const ciudadesNormalizadas = ventas.map((venta) => {

        return {
        ...venta,
        ciudad: venta.ciudad.trim().toLowerCase()
        }
    })

    const ciudadFiltrada = ciudadesNormalizadas.filter((ciudadBuscada) => ciudadBuscada.ciudad === ciudadNormalizada)

    const ventasCiudad = ciudadFiltrada.map((venta1) => {
        return valorVenta(venta1)
    })

    const ventasDeCiudad = ventasCiudad.reduce((acumulador, venta) => {
        return acumulador + venta
    }, 0)

    return ventasDeCiudad
}

function totalCiudadUnaPasada(ventas, ciudad) {
    const ciudadNormalizada = ciudad.trim().toLowerCase();
    let acumulador = 0
    for (const elemento of ventas){
        if (elemento.ciudad.trim().toLowerCase() === ciudadNormalizada){
           acumulador = acumulador + valorVenta(elemento)
        }
    }
    return acumulador
}

function clientesRecurrentesSet(ventas){
    const vistos = new Set();
    const recurrentes = new Set();
    
    for(const elemento of ventas){
        if (vistos.has(elemento.cliente)){
            recurrentes.add(elemento.cliente)
        }
        vistos.add(elemento.cliente)
    }
    const arregloRecurrentes = [...recurrentes]
    return arregloRecurrentes
}

function comprasPorCliente(ventas) {
    const compras = new Map();

    for (const elemento of ventas) {
        if (compras.has(elemento.cliente)) {
            const contador = compras.get(elemento.cliente);
            compras.set(elemento.cliente, contador + 1);
        } else {
            compras.set(elemento.cliente, 1);
        }
    }

    return compras;
}

function clientesRecurrentesMap(ventas) {
    const compras = comprasPorCliente(ventas);
    const recurrentes = [];

    for (const [clave, valor] of compras){
      if (valor >= 2)
      recurrentes.push(clave)
    }

    return recurrentes;
}

//Minireto 9 
function comboRegalo(catalogo, valor) {
        for (let i = 0; i < catalogo.length; i++){
            for(let j = i + 1; j < catalogo.length; j++){
                if (catalogo[i].precio + catalogo[j].precio === valor){
                    return {[catalogo[i].producto]: catalogo[i].precio, [catalogo[j].producto]: catalogo[j].precio, suma: catalogo[i].precio + catalogo[j].precio }
                } 
            }
        }
    return null
}

function comboRegaloMap(catalogo, valor) {
    const vistos = new Map();

    for (const elemento of catalogo) {
        const complemento = valor - elemento.precio;

        if (vistos.has(complemento)) {
            return {
                [vistos.get(complemento)]: complemento,
                [elemento.producto]: elemento.precio,
                suma: complemento + elemento.precio
            }
        }

        vistos.set(elemento.precio, elemento.producto);
    }

    return null;
}

function productoEstrellaPorCiudad(ventas) {
    const ciudades = new Map();

    // 1. Agrupar ciudades y contar productos
    for (const elemento of ventas) {
        const ciudadMinuscula = elemento.ciudad.trim().toLowerCase();
        const ciudad = ciudadMinuscula.charAt(0).toUpperCase() + ciudadMinuscula.slice(1);

        if (!ciudades.has(ciudad)) {
            ciudades.set(ciudad, new Map());
        }

        const productos = ciudades.get(ciudad);

        if (productos.has(elemento.producto)) {
            const contador = productos.get(elemento.producto);
            productos.set(elemento.producto, contador + 1);
        } else {
            productos.set(elemento.producto, 1);
        }
    }

    // 2. Encontrar el producto ganador de cada ciudad
    const resultado = {};

    for (const [ciudad, productos] of ciudades) {
        let productoGanador = null;
        let frecuenciaMayor = 0;

        for (const [producto, frecuencia] of productos) {
            if (frecuencia > frecuenciaMayor) {
                frecuenciaMayor = frecuencia;
                productoGanador = producto;
            }
        }

        resultado[ciudad] = productoGanador;
    }

    return resultado;
}

function primerClienteUnico(ventas) {
    const compras = comprasPorCliente(ventas);

    for (const elemento of ventas) {
        if (compras.get(elemento.cliente) === 1) {
            return elemento.cliente;
        }
    }

    return null;
}

function mejorSemanaBruta(dias, k) {
    if (k <= 0 || k > dias.length) {
        return null;
    }

    let totalMaximo = -Infinity;
    let diaInicio = 0;

    for (let i = 0; i <= dias.length - k; i++) {
        let suma = 0;

        for (let j = i; j < i + k; j++) {
            suma += dias[j];
        }

        if (suma > totalMaximo) {
            totalMaximo = suma;
            diaInicio = i + 1;
        }
    }

    return { totalMaximo, diaInicio };
}

function mejorSemana(dias, k) {
    if (k <= 0 || k > dias.length) {
        return null;
    }

    let suma = 0;

    // Calcular la primera ventana
    for (let i = 0; i < k; i++) {
        suma += dias[i];
    }

    let totalMaximo = suma;
    let diaInicio = 1;

    // Desplazar la ventana
    for (let i = k; i < dias.length; i++) {
        suma += dias[i];
        suma -= dias[i - k];

        if (suma > totalMaximo) {
            totalMaximo = suma;
            diaInicio = i - k + 2;
        }
    }

    return { totalMaximo, diaInicio };
}

function parMasCercano(precios, presupuesto) {
    const ordenados = [...precios].sort(
        (a, b) => a.precio - b.precio
    );

    let izquierda = 0;
    let derecha = ordenados.length - 1;

    let mejorSuma = -Infinity;
    let mejorPar = null;

    while (izquierda < derecha) {
        const producto1 = ordenados[izquierda];
        const producto2 = ordenados[derecha];

        const suma = producto1.precio + producto2.precio;

        if (suma <= presupuesto) {
            if (suma > mejorSuma) {
                mejorSuma = suma;

                mejorPar = {
                    [producto1.producto]: producto1.precio,
                    [producto2.producto]: producto2.precio,
                    suma: suma
                };
            }

            if (suma === presupuesto) {
                return mejorPar;
            }

            izquierda++;
        } else {
            derecha--;
        }
    }

    return mejorPar;
}

if (require.main === module) {
    // Pruebas con el arreglo completo
    console.log(valorVenta(ventas[0]));
    console.log(totalVendido(ventas));
    console.log(unidadesVendidas(ventas));
    console.log(ventaMayor(ventas));
    console.log(ticketPromedio(ventas));
    console.log(ventasPorCiudad(ventas, "Medellín"));

    // Pruebas con un solo elemento
    console.log(totalVendido([ventas[0]]));
    console.log(unidadesVendidas([ventas[0]]));
    console.log(ventaMayor([ventas[0]]));
    console.log(ticketPromedio([ventas[0]]));
    console.log(ventasPorCiudad([ventas[0]], "Medellín"));

    // Pruebas con un arreglo vacío
    console.log(totalVendido([]));
    console.log(unidadesVendidas([]));
    console.log(ventaMayor([]));
    console.log(ticketPromedio([]));
    console.log(ventasPorCiudad([], "Medellín"));

    // Pruebas de funciones con métodos
    console.log("Total vendido con métodos:", totalVendidoM(ventas));
    console.log("Total vendido con ciclo:", totalVendido(ventas));
    console.log("Total de unidades vendidas con métodos:", unidadesVendidasM(ventas));
    console.log("Total de unidades vendidas con ciclo:", unidadesVendidas(ventas));
    console.log("Total de ventas por ciudad con método:", ventasPorCiudadM(ventas, "Medellín"));
    console.log("Total de ventas por ciudad con ciclo:", ventasPorCiudad(ventas, "medellín"));
    console.log(totalPorCiudad(ventas));
    console.log("Unidades por producto:", unidadesPorProducto(ventas));
    console.log(topProductosPorValor(ventas, 3));
    console.log(ventasDelDia(ventas, "2026-09-01"));
    console.log(ventasDelDia(ventas, "2026-01-01"));
    const pruebaCiudades = [
        { ciudad: "Bogotá", cantidad: 1, precio: 26000 },
        { ciudad: "Bogotá ", cantidad: 1, precio: 26000 },
        { ciudad: "bogotá", cantidad: 1, precio: 26000 }
    ];

    console.log(totalPorCiudad(pruebaCiudades));
        console.log("---Mediciones---")
    const contador = {operaciones: 0}
    console.log(totalVendidoMedido(ventas, contador))
    console.log(contador)

    const contadorVentaMayor = {operaciones: 0}
    console.log(ventaMayorMedido(ventas, contadorVentaMayor))
    console.log(contadorVentaMayor)

    const contadorCiudad = { operaciones: 0 }
    console.log(totalPorCiudadMedido(ventas, contadorCiudad))
    console.log(contadorCiudad)

    //Funcion Moodle
    const ventasFuncionMoodle = [
        { id: 1, cliente: "C01" },
        { id: 2, cliente: "C02" },
        { id: 3, cliente: "C01" },
        { id: 4, cliente: "C03" },
        { id: 5, cliente: "C02" }
    ];
    console.log("---Funcion del Moodle---")
    console.log(clientesRecurrentes(ventasFuncionMoodle));

    //Mini reto 7 
    console.log("---Mini reto 7---")
    console.log(totalCiudadCadena(ventas, "Medellín"))

    console.log("---Total Ciudades---")
    console.log(totalCiudadUnaPasada(ventas, "Medellín"))

    //Mini Reto 8
    console.log("---Clientes Recurrentes con Set---")
    console.log(clientesRecurrentesSet(ventas))

    //Mini Reto 9
    console.log("---Combo Regalo---")
    console.log(comboRegalo(catalogo, 87000))

    console.log("---Combo Regalo con Map---")
    console.log(comboRegaloMap(catalogo, 87000))
    console.log(comboRegaloMap(catalogo, 61000))
    console.log(comboRegaloMap(catalogo, 10000))

    console.log("---Combo Regalo varios valores---")
    for (const valor of [87000, 61000, 10000]) {
        console.log("Valor:", valor);
        console.log("Original:", comboRegalo(catalogo, valor));
        console.log("Map:", comboRegaloMap(catalogo, valor));

        console.log("---Combo Regalo arreglo vacio---")
        console.log(comboRegalo([], 87000));
        console.log(comboRegaloMap([], 87000));

        console.log("---Producto Estrella Por Ciudad---");
        console.log(productoEstrellaPorCiudad(ventas));

        console.log("---Producto Estrella Arreglo Vacío---");
        console.log(productoEstrellaPorCiudad([]));
    }

    console.log("---Primer Cliente Único---");
    console.log(primerClienteUnico(ventas));

    console.log("---Primer Cliente Único: Arreglo Vacío---");
    console.log(primerClienteUnico([]));

    console.log("---Primer Cliente Único: Todos Recurrentes---");
    console.log(primerClienteUnico([
        { cliente: "C01" },
        { cliente: "C02" },
        { cliente: "C01" },
        { cliente: "C02" }
    ]));

    console.log("--- Par más cercano al presupuesto ---");

    for (const presupuesto of [100000, 140000, 40000]) {
        console.log("Presupuesto:", presupuesto);
        console.log(parMasCercano(catalogo, presupuesto));
    }

    console.log("--- Catálogo vacío ---");
    console.log(parMasCercano([], 100000));
}

// Exportaciones
module.exports = {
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
    totalVendidoMedido,
    ventaMayorMedido,
    totalPorCiudadMedido,
    primeraVenta,
    primeraVentaMedido,
    clientesRecurrentes,
    totalCiudadCadena,
    totalCiudadUnaPasada,
    clientesRecurrentesSet,
    comprasPorCliente,
    clientesRecurrentesMap,
    comboRegalo,
    comboRegaloMap,
    productoEstrellaPorCiudad,
    primerClienteUnico,
    mejorSemanaBruta,
    mejorSemana,
    parMasCercano
};