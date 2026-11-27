// EJ08: Priorización de pedidos

class Pedido { // Clase que representa el pedido de un cliente
    #lineas; // Array privado con las líneas de compra

    constructor({ id, nombreCliente, estaEntregado = false, esUrgente = false, lineas = [] }) { // Desestructura con valores por defecto
        this.id = id; // Guarda el identificador del pedido
        this.nombreCliente = nombreCliente; // Guarda el nombre del cliente
        this.estaEntregado = estaEntregado; // Guarda si ya se ha entregado
        this.esUrgente = esUrgente; // Guarda si el pedido es urgente
        this.#lineas = lineas.map(({ nombre, precioUnitario, cantidad = 1 }) => ({ nombre, precioUnitario, cantidad })); // Crea objetos nuevos para no compartirlos con fuera
    } // Fin del constructor

    calcularTotal() { // Suma el importe de todas las líneas
        return this.#lineas.reduce((total, { precioUnitario, cantidad }) => total + precioUnitario * cantidad, 0); // Precio por cantidad, empieza en 0
    } // Fin de calcularTotal

    crearResumen() { // Crea un objeto nuevo con los datos principales
        const { id, nombreCliente } = this; // Desestructura id y nombreCliente de la instancia
        return { id, nombreCliente, importeTotal: this.calcularTotal() }; // Usa calcularTotal de la instancia (incluye recargo si lo hay)
    } // Fin de crearResumen
} // Fin de la clase Pedido

class PedidoConRecargo extends Pedido { // Pedido que suma un recargo fijo, hereda de Pedido
    #importeRecargo; // Recargo privado que se suma una vez

    constructor({ importeRecargo = 0, ...datosPedido }) { // Saca el recargo y junta el resto con rest
        super(datosPedido); // Pasa los datos comunes al constructor de Pedido
        this.#importeRecargo = importeRecargo; // Guarda el recargo
    } // Fin del constructor

    calcularTotal() { // Sobrescribe el total heredado
        return super.calcularTotal() + this.#importeRecargo; // Total de la clase base más el recargo
    } // Fin de calcularTotal
} // Fin de la clase PedidoConRecargo

class GestorPedidos { // Clase que gestiona y ordena los pedidos
    #pedidos; // Array privado con los pedidos en orden de llegada

    constructor({ pedidos = [] } = {}) { // Desestructura el objeto; si no llega se usa {}
        this.#pedidos = pedidos.slice(); // Copia el array con las mismas instancias
    } // Fin del constructor

    #obtenerPendientes() { // Método privado auxiliar para no repetir el filtro
        return this.#pedidos.filter((pedido) => !pedido.estaEntregado); // Pedidos que aún no se han entregado
    } // Fin de obtenerPendientes

    agregarPedidos(...nuevosPedidos) { // Parámetro rest con los pedidos recibidos
        this.#pedidos.push(...nuevosPedidos); // Añade los pedidos al final en el mismo orden
        return this.#pedidos.length; // Devuelve cuántos pedidos hay ahora
    } // Fin de agregarPedidos

    obtenerResumenes() { // Devuelve el resumen de cada pedido
        return this.#pedidos.map((pedido) => pedido.crearResumen()); // map crea un array nuevo con los resúmenes
    } // Fin de obtenerResumenes

    calcularImportePendiente() { // Suma los totales de los pedidos no entregados
        return this.#obtenerPendientes().reduce((total, pedido) => total + pedido.calcularTotal(), 0); // Cada pedido calcula su total
    } // Fin de calcularImportePendiente

    obtenerPendientesOrdenados() { // Devuelve los pendientes por prioridad
        return this.#obtenerPendientes().sort((pedidoA, pedidoB) => { // sort trabaja sobre la copia que devuelve filter
            if (pedidoA.esUrgente !== pedidoB.esUrgente) { // Criterio 1: urgencia distinta
                return pedidoA.esUrgente ? -1 : 1; // El urgente va antes
            } // Fin del if
            const diferenciaTotal = pedidoB.calcularTotal() - pedidoA.calcularTotal(); // Criterio 2: mayor total primero
            if (diferenciaTotal !== 0) { // Si los totales son distintos
                return diferenciaTotal; // Ordena de mayor a menor total
            } // Fin del if
            return pedidoA.id - pedidoB.id; // Criterio 3: menor id primero
        }); // Fin del sort
    } // Fin de obtenerPendientesOrdenados

    obtenerPrimerosPendientes(cantidad = 3) { // Devuelve los primeros pendientes por prioridad
        return this.obtenerPendientesOrdenados().slice(0, cantidad); // slice corta hasta la cantidad pedida
    } // Fin de obtenerPrimerosPendientes
} // Fin de la clase GestorPedidos

function main_ej08() { // Programa principal del ejercicio
    const lineas = [ // Array local de líneas de compra
        { nombre: "Teclado", precioUnitario: 25, cantidad: 2 }, // Línea con cantidad
        { nombre: "Ratón", precioUnitario: 15 } // Línea sin cantidad (vale 1)
    ]; // Fin del array de líneas
    const p1 = new Pedido({ id: 1, nombreCliente: "Ana", lineas }); // Crea el pedido 1
    lineas[0].precioUnitario = 999; // Cambia el array de fuera (no debe afectar a p1)
    lineas.push({ nombre: "Añadido externo", precioUnitario: 100, cantidad: 1 }); // Añade una línea fuera (no debe afectar a p1)
    console.log(p1.calcularTotal()); // => 65

    const p2 = new PedidoConRecargo({ // Pedido urgente con recargo
        id: 2, nombreCliente: "Luis", esUrgente: true, importeRecargo: 5, // Datos del pedido y recargo
        lineas: [{ nombre: "Cable", precioUnitario: 5, cantidad: 4 }] // Una línea de compra
    }); // Fin de la creación de p2
    const p3 = new Pedido({ // Pedido ya entregado
        id: 3, nombreCliente: "Marta", estaEntregado: true, // Datos del pedido
        lineas: [{ nombre: "Monitor", precioUnitario: 100, cantidad: 1 }] // Una línea de compra
    }); // Fin de la creación de p3
    const p4 = new Pedido({ // Pedido urgente
        id: 4, nombreCliente: "Eva", esUrgente: true, // Datos del pedido
        lineas: [{ nombre: "Disco", precioUnitario: 80 }] // Una línea sin cantidad
    }); // Fin de la creación de p4
    const p5 = new Pedido({ // Otro pedido urgente
        id: 5, nombreCliente: "Pablo", esUrgente: true, // Datos del pedido
        lineas: [{ nombre: "Memoria", precioUnitario: 40, cantidad: 2 }] // Una línea de compra
    }); // Fin de la creación de p5
    const gestor = new GestorPedidos({ pedidos: [p1, p2, p3, p4, p5] }); // Crea el gestor con los cinco pedidos

    console.log(p2.crearResumen()); // => { id: 2, nombreCliente: "Luis", importeTotal: 25 }
    console.log(gestor.calcularImportePendiente()); // => 250
    console.log(gestor.obtenerPendientesOrdenados().map(({ id }) => id)); // => [4, 5, 2, 1]
    console.log(gestor.obtenerResumenes().map(({ id }) => id)); // => [1, 2, 3, 4, 5]

    const [primero, ...resto] = gestor.obtenerPrimerosPendientes(2); // Primer pedido y el resto en un array
    console.log(primero.nombreCliente); // => "Eva"
    console.log(resto.map(({ nombreCliente }) => nombreCliente)); // => ["Pablo"]
    console.log(gestor.obtenerPrimerosPendientes(0)); // => []
    console.log(gestor.agregarPedidos(new Pedido({ id: 6, nombreCliente: "Nora" }))); // => 6
    console.log(new GestorPedidos().calcularImportePendiente()); // => 0
} // Fin de main_ej08

main_ej08(); // Ejecuta el programa principal
