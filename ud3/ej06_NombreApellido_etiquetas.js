// EJ06: Etiquetas y contexto de this

class GestorEtiquetas { // Clase que prepara y presenta etiquetas
    #etiquetas; // Array privado con las etiquetas ya preparadas

    constructor({ texto = "", prefijo = "Tema" } = {}) { // Desestructura el objeto; si no llega se usa {}
        this.prefijo = prefijo; // Guarda el prefijo público
        this.#etiquetas = GestorEtiquetas.normalizarEtiquetas(texto); // Prepara las etiquetas con el método estático
    } // Fin del constructor

    static normalizarEtiquetas(texto) { // Convierte el texto en un array de etiquetas limpias
        return texto // Parte del texto recibido
            .split(",") // Separa el texto por comas
            .map((etiqueta) => etiqueta.trim().toLowerCase()) // Quita espacios de los extremos y pasa a minúsculas
            .filter((etiqueta) => etiqueta !== ""); // Descarta las etiquetas vacías
    } // Fin de normalizarEtiquetas

    eliminarEtiquetasDuplicadas() { // Deja solo la primera aparición de cada etiqueta
        this.#etiquetas = this.#etiquetas.filter( // Se queda con las que pasen la condición
            (etiqueta, posicion, lista) => lista.indexOf(etiqueta) === posicion // Es la primera si indexOf coincide con su posición
        ); // Fin del filter
        return this.#etiquetas.slice(); // Devuelve una copia para proteger el array privado
    } // Fin de eliminarEtiquetasDuplicadas

    contieneEtiqueta(etiqueta) { // Comprueba si existe una etiqueta
        const etiquetaPreparada = etiqueta.trim().toLowerCase(); // La prepara igual que las guardadas
        return this.#etiquetas.includes(etiquetaPreparada); // includes devuelve true si está
    } // Fin de contieneEtiqueta

    generarResumen() { // Junta todas las etiquetas en un texto
        return this.#etiquetas.join(" | "); // join las une con " | " (cadena vacía si no hay)
    } // Fin de generarResumen

    formatearEtiqueta(etiqueta, sufijo = "") { // Método normal: su this depende de cómo se llame
        return `${this.prefijo}: ${etiqueta}${sufijo}`; // Usa el prefijo del objeto que actúe como this
    } // Fin de formatearEtiqueta

    obtenerEtiquetasFormateadas() { // Devuelve todas las etiquetas con prefijo
        return this.#etiquetas.map((etiqueta) => this.formatearEtiqueta(etiqueta)); // La flecha mantiene el this del gestor
    } // Fin de obtenerEtiquetasFormateadas

    crearFormateador() { // Devuelve una función con el this fijado al gestor
        return this.formatearEtiqueta.bind(this); // bind crea una función nueva cuyo this siempre es este gestor
    } // Fin de crearFormateador
} // Fin de la clase GestorEtiquetas

function main_ej06() { // Programa principal del ejercicio
    const gestor = new GestorEtiquetas({ // Crea el gestor con texto y prefijo
        texto: " JavaScript, arrays, , JAVASCRIPT, NODE, arrays ", // Texto con espacios, vacías y repetidas
        prefijo: "Curso" // Prefijo para presentar las etiquetas
    }); // Fin de la creación del gestor
    console.log(gestor.eliminarEtiquetasDuplicadas()); // => ["javascript", "arrays", "node"]
    console.log(gestor.contieneEtiqueta(" NODE ")); // => true
    console.log(gestor.generarResumen()); // => "javascript | arrays | node"
    console.log(gestor.obtenerEtiquetasFormateadas()); // => ["Curso: javascript", "Curso: arrays", "Curso: node"]

    const formatearEtiqueta = gestor.formatearEtiqueta; // Guarda el método separado de su objeto
    console.log(formatearEtiqueta.call({ prefijo: "Aviso" }, "node", "!")); // => "Aviso: node!"
    console.log(formatearEtiqueta.apply({ prefijo: "Lista" }, ["arrays", "."])); // => "Lista: arrays."

    const fijo = gestor.crearFormateador(); // Obtiene la función enlazada al gestor
    console.log(fijo("node")); // => "Curso: node"
    console.log(fijo.call({ prefijo: "Otro" }, "node")); // => "Curso: node"

    try { // Intenta llamar al método sin receptor
        formatearEtiqueta("node"); // this es undefined y falla al leer prefijo
    } catch (error) { // Captura el error para seguir
        console.log(error.name); // => "TypeError"
    } // Fin del try/catch
    console.log(new GestorEtiquetas().generarResumen()); // => ""
} // Fin de main_ej06

main_ej06(); // Ejecuta el programa principal
