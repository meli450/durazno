// EJ01: Gestión de turnos de una oficina

class Persona { // Clase que representa a una persona en la cola
    constructor({ id, nombre }) { // Desestructura el objeto recibido directamente en el parámetro
        this.id = id; // Guarda el identificador único de la persona
        this.nombre = nombre; // Guarda el nombre de la persona
    } // Fin del constructor

    toString() { // Representación de la persona como texto
        return `${this.id}: ${this.nombre}`; // Devuelve "<id>: <nombre>"
    } // Fin de toString
} // Fin de la clase Persona

class Oficina { // Clase que gestiona la cola de espera de una oficina
    constructor(nombre = "Oficina de empleo público de Moncada") { // Nombre opcional con valor por defecto
        this.nombre = nombre; // Guarda el nombre de la oficina
        this.personas = []; // Cola de personas, empieza vacía
    } // Fin del constructor

    incorporar(persona) { // Añade una persona al final de la cola
        return this.personas.push(persona); // push añade al final y devuelve la nueva longitud
    } // Fin de incorporar

    incorporarUrgente(persona) { // Añade una persona al principio de la cola
        return this.personas.unshift(persona); // unshift añade al inicio y devuelve la nueva longitud
    } // Fin de incorporarUrgente

    atender() { // Atiende a la primera persona de la cola
        return this.personas.shift(); // shift quita y devuelve la primera (undefined si está vacía)
    } // Fin de atender

    cancelarUltimo() { // Quita a la última persona que espera
        return this.personas.pop(); // pop quita y devuelve la última (undefined si está vacía)
    } // Fin de cancelarUltimo
} // Fin de la clase Oficina

function main_ej01() { // Programa principal del ejercicio
    const oficina = new Oficina("Información"); // Crea una oficina con nombre propio
    const ana = new Persona({ id: 1, nombre: "Ana" }); // Crea la persona Ana
    const luis = new Persona({ id: 2, nombre: "Luis" }); // Crea la persona Luis
    const eva = new Persona({ id: 3, nombre: "Eva" }); // Crea la persona Eva

    console.log(oficina.incorporar(ana)); // => 1
    console.log(oficina.incorporar(luis)); // => 2
    console.log(oficina.incorporarUrgente(eva)); // => 3
    console.log(String(oficina.atender())); // => "3: Eva"
    console.log(String(oficina.cancelarUltimo())); // => "2: Luis"
    console.log(oficina.personas[0] === ana); // => true
    console.log(oficina.atender() === ana); // => true
    console.log(oficina.atender()); // => undefined
    console.log(oficina.cancelarUltimo()); // => undefined
    console.log(new Oficina().personas.length); // => 0
} // Fin de main_ej01

main_ej01(); // Ejecuta el programa principal
