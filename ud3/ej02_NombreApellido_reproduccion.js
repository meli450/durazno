// EJ02: Edición de una lista de reproducción

class ListaReproduccion { // Clase que guarda una lista de canciones
    #titulos; // Array privado con los títulos de las canciones

    constructor({ nombre, titulos = [] }) { // Desestructura el objeto; titulos vale [] si no llega
        this.nombre = nombre; // Guarda el nombre de la lista
        this.#titulos = titulos.slice(); // Guarda una copia para no compartir la referencia de fuera
    } // Fin del constructor

    insertar(posicion, titulo) { // Inserta un título en una posición sin borrar nada
        this.#titulos.splice(posicion, 0, titulo); // splice con 0 borrados solo inserta
        return this.#titulos.length; // Devuelve la nueva longitud de la lista
    } // Fin de insertar

    eliminar(titulo) { // Elimina la primera aparición de un título
        const posicion = this.#titulos.indexOf(titulo); // Busca la posición del título (-1 si no está)
        if (posicion === -1) { // Si no se ha encontrado el título
            return false; // No se elimina nada
        } // Fin del if
        this.#titulos.splice(posicion, 1); // Borra un elemento en esa posición
        return true; // Indica que se ha eliminado
    } // Fin de eliminar

    sustituir(posicion, nuevoTitulo) { // Cambia el título de una posición por otro
        const fueraDeRango = posicion < 0 || posicion >= this.#titulos.length; // Comprueba si la posición no existe
        if (fueraDeRango) { // Si la posición no es válida
            return undefined; // No se modifica la lista
        } // Fin del if
        const [tituloAnterior] = this.#titulos.splice(posicion, 1, nuevoTitulo); // splice devuelve un array; se desestructura el primero
        return tituloAnterior; // Devuelve el título que había antes
    } // Fin de sustituir

    fragmento(inicio, fin) { // Devuelve una parte de la lista
        return this.#titulos.slice(inicio, fin); // slice incluye inicio, excluye fin y no modifica el original
    } // Fin de fragmento

    listar() { // Devuelve todos los títulos
        return this.#titulos.slice(); // Copia del array para que no se pueda modificar el privado
    } // Fin de listar
} // Fin de la clase ListaReproduccion

function main_ej02() { // Programa principal del ejercicio
    const originales = ["Amanecer", "Horizonte", "Volver"]; // Array original de canciones
    const lista = new ListaReproduccion({ nombre: "Viaje", titulos: originales }); // Crea la lista a partir del array
    originales[0] = "Cambio externo"; // Cambia el array de fuera para comprobar que la lista no cambia

    console.log(lista.listar()); // => ["Amanecer", "Horizonte", "Volver"]
    console.log(lista.insertar(1, "Brisa")); // => 4
    console.log(lista.eliminar("Volver")); // => true
    console.log(lista.sustituir(0, "Luz")); // => "Amanecer"
    console.log(lista.sustituir(99, "Error")); // => undefined
    console.log(lista.eliminar("Silencio")); // => false
    console.log(lista.fragmento(1, 3)); // => ["Brisa", "Horizonte"]

    const copia = lista.listar(); // Obtiene una copia de la lista
    copia.pop(); // Modifica solo la copia
    console.log(lista.listar()); // => ["Luz", "Brisa", "Horizonte"]
} // Fin de main_ej02

main_ej02(); // Ejecuta el programa principal
