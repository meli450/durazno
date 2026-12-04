// EJ07: Préstamos de una biblioteca

class Prestamo { // Clase base de un préstamo normal
    static #PLAZO_NORMAL_DIAS = 14; // Días permitidos en un préstamo normal

    constructor({ id, titulo, nombreLector, diasTranscurridos = 0, estaDevuelto = false }) { // Desestructura con valores por defecto
        this.id = id; // Guarda el identificador del préstamo
        this.titulo = titulo; // Guarda el título de la obra
        this.nombreLector = nombreLector; // Guarda el nombre del lector
        this.diasTranscurridos = diasTranscurridos; // Guarda los días que han pasado
        this.estaDevuelto = estaDevuelto; // Guarda si la obra ya se devolvió
    } // Fin del constructor

    obtenerPlazoDias() { // Devuelve el plazo del préstamo normal
        return Prestamo.#PLAZO_NORMAL_DIAS; // 14 días
    } // Fin de obtenerPlazoDias

    estaVencido() { // Indica si el préstamo ha superado su plazo
        return !this.estaDevuelto && this.diasTranscurridos > this.obtenerPlazoDias(); // Usa el plazo de la propia instancia
    } // Fin de estaVencido

    toString() { // Representación del préstamo como texto
        return `${this.nombreLector}: ${this.titulo}`; // Devuelve "<nombreLector>: <titulo>"
    } // Fin de toString
} // Fin de la clase Prestamo

class PrestamoEspecial extends Prestamo { // Préstamo con un plazo diferente, hereda de Prestamo
    static #PLAZO_ESPECIAL_DIAS = 21; // Plazo por defecto de un préstamo especial
    #plazoDias; // Plazo privado de este préstamo

    constructor({ plazoDias = PrestamoEspecial.#PLAZO_ESPECIAL_DIAS, ...datosPrestamo }) { // Saca plazoDias y junta el resto con rest
        super(datosPrestamo); // Pasa los datos comunes al constructor de Prestamo
        this.#plazoDias = plazoDias; // Guarda el plazo propio
    } // Fin del constructor

    obtenerPlazoDias() { // Sobrescribe el plazo heredado
        return this.#plazoDias; // Devuelve el plazo de este préstamo especial
    } // Fin de obtenerPlazoDias

    toString() { // Sobrescribe la representación heredada
        return `${super.toString()} [especial]`; // Reutiliza el texto de la clase base y añade la marca
    } // Fin de toString
} // Fin de la clase PrestamoEspecial

class Biblioteca { // Clase que gestiona los préstamos de una biblioteca
    #prestamos; // Array privado con los préstamos

    constructor({ nombre, prestamos = [] }) { // Desestructura el objeto; prestamos vale [] si no llega
        this.nombre = nombre; // Guarda el nombre de la biblioteca
        this.#prestamos = prestamos.slice(); // Copia el array con las mismas instancias
    } // Fin del constructor

    obtenerPrestamosVencidos() { // Devuelve los préstamos vencidos
        return this.#prestamos.filter((prestamo) => prestamo.estaVencido()); // Cada préstamo decide si está vencido
    } // Fin de obtenerPrestamosVencidos

    tienePrestamosVencidos(nombreLector) { // Comprueba si un lector tiene algo vencido
        return this.obtenerPrestamosVencidos().some((prestamo) => prestamo.nombreLector === nombreLector); // some: true si al menos uno coincide
    } // Fin de tienePrestamosVencidos

    registrarDevolucion(id) { // Marca un préstamo como devuelto
        const prestamo = this.#prestamos.find((prestamoActual) => prestamoActual.id === id); // Busca el préstamo por id
        if (!prestamo || prestamo.estaDevuelto) { // Si no existe o ya estaba devuelto
            return false; // No se cambia nada
        } // Fin del if
        prestamo.estaDevuelto = true; // Marca la obra como devuelta
        return true; // Indica que se ha registrado
    } // Fin de registrarDevolucion

    mostrarAvisosVencimiento() { // Muestra un aviso por cada préstamo vencido
        this.obtenerPrestamosVencidos().forEach((prestamo) => { // La flecha mantiene el this de la biblioteca
            console.log(`${this.nombre}: ${String(prestamo)}`); // String usa el toString de cada préstamo
        }); // Fin del forEach
    } // Fin de mostrarAvisosVencimiento
} // Fin de la clase Biblioteca

function main_ej07() { // Programa principal del ejercicio
    const normal = new Prestamo({ id: 1, titulo: "El faro", nombreLector: "Ana", diasTranscurridos: 20 }); // Préstamo normal
    const especial = new PrestamoEspecial({ id: 2, titulo: "La isla", nombreLector: "Luis", diasTranscurridos: 20 }); // Especial de 21 días
    const vencido = new PrestamoEspecial({ // Especial con plazo de 7 días
        id: 3, titulo: "El bosque", nombreLector: "Eva", diasTranscurridos: 10, // Datos comunes del préstamo
        plazoDias: 7 // Plazo propio
    }); // Fin de la creación del préstamo
    const biblioteca = new Biblioteca({ nombre: "Centro", prestamos: [normal, especial, vencido] }); // Crea la biblioteca

    console.log(especial instanceof Prestamo); // => true
    console.log(especial.estaVencido()); // => false
    console.log(biblioteca.obtenerPrestamosVencidos().map(({ id }) => id)); // => [1, 3]
    console.log(biblioteca.tienePrestamosVencidos("Luis")); // => false
    console.log(biblioteca.tienePrestamosVencidos("Eva")); // => true
    biblioteca.mostrarAvisosVencimiento(); // Muestra los avisos de vencimiento
    // => "Centro: Ana: El faro"
    // => "Centro: Eva: El bosque [especial]"
    console.log(biblioteca.registrarDevolucion(1)); // => true
    console.log(biblioteca.registrarDevolucion(1)); // => false
    console.log(biblioteca.registrarDevolucion(99)); // => false
    console.log(biblioteca.obtenerPrestamosVencidos().map(({ id }) => id)); // => [3]
    console.log(new Biblioteca({ nombre: "Vacia" }).tienePrestamosVencidos("Ana")); // => false
} // Fin de main_ej07

main_ej07(); // Ejecuta el programa principal
