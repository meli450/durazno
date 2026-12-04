// EJ05: Control de existencias

class Producto { // Clase que representa un artículo del almacén
    #precioUnitario; // Precio privado de una unidad

    constructor({ id, nombre, precioUnitario, stock = 0 }) { // Desestructura el objeto; stock vale 0 si no llega
        this.#validarPrecioUnitario(precioUnitario); // Comprueba el precio antes de guardarlo
        this.id = id; // Guarda el identificador del producto
        this.nombre = nombre; // Guarda el nombre del producto
        this.stock = stock; // Guarda las unidades disponibles
        this.#precioUnitario = precioUnitario; // Guarda el precio ya validado
    } // Fin del constructor

    #validarPrecioUnitario(precioUnitario) { // Método privado que valida el precio
        if (precioUnitario < 0) { // Si el precio es negativo
            throw new RangeError("El precio unitario no puede ser negativo"); // Lanza un error de rango
        } // Fin del if
    } // Fin de validarPrecioUnitario

    obtenerPrecioUnitario() { // Consulta el precio privado
        return this.#precioUnitario; // Devuelve el precio unitario
    } // Fin de obtenerPrecioUnitario

    actualizarPrecioUnitario(precioUnitario) { // Cambia el precio si es válido
        this.#validarPrecioUnitario(precioUnitario); // Si no es válido lanza el error y no sigue
        this.#precioUnitario = precioUnitario; // Guarda el nuevo precio
        return precioUnitario; // Devuelve el precio guardado
    } // Fin de actualizarPrecioUnitario

    valueOf() { // Conversión del producto a número
        return this.#precioUnitario * this.stock; // Valor de las existencias: precio por unidades
    } // Fin de valueOf

    toString() { // Conversión del producto a texto
        return `${this.nombre}: ${this.stock} uds`; // Devuelve "<nombre>: <stock> uds"
    } // Fin de toString
} // Fin de la clase Producto

class Almacen { // Clase que guarda y consulta los productos
    #listaProductos; // Array privado con las instancias de Producto

    constructor(...productos) { // Parámetro rest: recoge todos los productos recibidos
        this.#listaProductos = productos; // rest ya crea un array nuevo (vacío si no hay argumentos)
    } // Fin del constructor

    buscarPorId(id) { // Busca un producto por su identificador
        return this.#listaProductos.find(({ id: idProducto }) => idProducto === id); // Renombra id a idProducto al desestructurar
    } // Fin de buscarPorId

    eliminarPorId(id) { // Retira un producto de la lista
        const posicion = this.#listaProductos.findIndex((producto) => producto.id === id); // Busca su posición (-1 si no está)
        if (posicion === -1) { // Si no existe el producto
            return false; // No se elimina nada
        } // Fin del if
        this.#listaProductos.splice(posicion, 1); // Quita el producto de la lista
        return true; // Indica que se ha eliminado
    } // Fin de eliminarPorId

    obtenerProductosConPocoStock(limite) { // Devuelve los productos con stock menor que el límite
        return this.#listaProductos.filter((producto) => producto.stock < limite); // filter crea un array nuevo
    } // Fin de obtenerProductosConPocoStock

    calcularValorExistencias() { // Suma el valor de todos los productos
        return this.#listaProductos.reduce((total, producto) => total + producto.valueOf(), 0); // Usa valueOf de cada producto, empieza en 0
    } // Fin de calcularValorExistencias
} // Fin de la clase Almacen

function main_ej05() { // Programa principal del ejercicio
    const teclado = new Producto({ id: 1, nombre: "Teclado", precioUnitario: 25, stock: 4 }); // Crea el teclado
    const raton = new Producto({ id: 2, nombre: "Ratón", precioUnitario: 15, stock: 2 }); // Crea el ratón
    const monitor = new Producto({ id: 3, nombre: "Monitor", precioUnitario: 180 }); // Crea el monitor sin stock
    const almacen = new Almacen(teclado, raton, monitor); // Crea el almacén con los tres productos

    console.log(almacen.buscarPorId(2) === raton); // => true
    console.log(almacen.buscarPorId(99)); // => undefined
    console.log(almacen.obtenerProductosConPocoStock(3).map(({ nombre }) => nombre)); // => ["Ratón", "Monitor"]
    console.log(Number(teclado)); // => 100
    console.log(String(teclado)); // => "Teclado: 4 uds"
    console.log(almacen.calcularValorExistencias()); // => 130
    console.log(raton.actualizarPrecioUnitario(20)); // => 20
    console.log(almacen.calcularValorExistencias()); // => 140

    try { // Intenta poner un precio negativo
        raton.actualizarPrecioUnitario(-1); // Esta llamada lanza el error
    } catch (error) { // Captura el error para que el programa siga
        console.log(error.name); // => "RangeError"
    } // Fin del try/catch
    console.log(raton.obtenerPrecioUnitario()); // => 20
    console.log(almacen.eliminarPorId(3)); // => true
    console.log(almacen.eliminarPorId(99)); // => false
    console.log(new Almacen().calcularValorExistencias()); // => 0
} // Fin de main_ej05

main_ej05(); // Ejecuta el programa principal
