// EJ03: Inscripciones a un taller

class Taller { // Clase que representa un taller con sus inscritos
    #nombresInscritos; // Array privado con los nombres en orden de inscripción

    constructor({ titulo, nombresInscritos = [] }) { // Desestructura el objeto; [] si no hay inscritos
        this.titulo = titulo; // Guarda el título del taller
        this.#nombresInscritos = nombresInscritos.slice(); // Copia el array recibido para que no se modifique desde fuera
    } // Fin del constructor

    inscribirParticipantes(...nombres) { // Parámetro rest: junta todos los argumentos en un array
        this.#nombresInscritos = this.#nombresInscritos.concat(nombres); // concat une los nuevos al final
        return this.#nombresInscritos.length; // Devuelve cuántos inscritos hay ahora
    } // Fin de inscribirParticipantes

    estaInscrito(nombre) { // Comprueba si un nombre está inscrito sin mirar mayúsculas
        const nombresEnMinusculas = this.#nombresInscritos.map((inscrito) => inscrito.toLowerCase()); // Pasa los inscritos a minúsculas
        return nombresEnMinusculas.includes(nombre.toLowerCase()); // includes busca el nombre también en minúsculas
    } // Fin de estaInscrito

    obtenerRepartoPlazas(plazas) { // Calcula quién entra y quién queda en espera
        const admitidos = this.#nombresInscritos.slice(0, plazas); // Los primeros hasta completar las plazas
        const enEspera = this.#nombresInscritos.slice(plazas); // El resto desde esa posición
        return [admitidos, enEspera]; // Devuelve los dos arrays (son copias nuevas)
    } // Fin de obtenerRepartoPlazas
} // Fin de la clase Taller

function main_ej03() { // Programa principal del ejercicio
    const taller = new Taller({ titulo: "Robótica", nombresInscritos: ["Ana", "Luis"] }); // Crea el taller con dos inscritos
    console.log(taller.inscribirParticipantes("Eva", "Pablo")); // => 4
    console.log(taller.inscribirParticipantes()); // => 4
    console.log(taller.estaInscrito("Eva")); // => true
    console.log(taller.estaInscrito("eva")); // El enunciado dice "false", pero la regla pide no distinguir mayúsculas, así que sale true

    const [admitidos, espera] = taller.obtenerRepartoPlazas(2); // Desestructuración de arrays
    console.log(admitidos); // => ["Ana", "Luis"]
    console.log(espera); // => ["Eva", "Pablo"]

    const [primera, ...resto] = admitidos; // Desestructuración de arrays con resto
    console.log(primera); // => "Ana"
    console.log(resto); // => ["Luis"]
    console.log(taller.obtenerRepartoPlazas(0)); // => [[], ["Ana", "Luis", "Eva", "Pablo"]]
    console.log(taller.obtenerRepartoPlazas(9)); // => [["Ana", "Luis", "Eva", "Pablo"], []]
} // Fin de main_ej03

main_ej03(); // Ejecuta el programa principal
