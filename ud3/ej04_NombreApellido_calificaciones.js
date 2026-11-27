// EJ04: Análisis de calificaciones

class Alumno { // Clase que representa a un alumno con su nota
    static #cantidadCreados = 0; // Contador privado compartido por todas las instancias
    static #NOTA_APROBADO = 5; // Nota mínima para aprobar

    constructor(id, nombre, nota = 0) { // Tres parámetros separados; nota vale 0 si no llega
        this.id = id; // Guarda el identificador del alumno
        this.nombre = nombre; // Guarda el nombre del alumno
        this.nota = nota; // Guarda la nota del alumno
        Alumno.#cantidadCreados++; // Suma uno al contador de alumnos creados
    } // Fin del constructor

    static obtenerCantidadCreados() { // Método estático para consultar el contador
        return Alumno.#cantidadCreados; // Devuelve cuántos alumnos se han creado
    } // Fin de obtenerCantidadCreados

    static crearDesdeFila(fila) { // Crea un alumno a partir de un array [id, nombre, nota]
        const [id, nombre, nota = 0] = fila; // Desestructura el array; nota vale 0 si falta
        return new Alumno(id, nombre, nota); // Crea el alumno con el constructor normal (suma 1 al contador)
    } // Fin de crearDesdeFila

    haAprobado() { // Indica si el alumno ha aprobado
        return this.nota >= Alumno.#NOTA_APROBADO; // true si la nota es 5 o más
    } // Fin de haAprobado

    toString() { // Representación del alumno como texto
        return `${this.nombre}: ${this.nota}`; // Devuelve "<nombre>: <nota>"
    } // Fin de toString
} // Fin de la clase Alumno

class Grupo { // Clase que agrupa alumnos y hace consultas sobre sus notas
    #alumnos; // Array privado con las instancias de Alumno

    constructor(nombre, alumnos = []) { // Dos parámetros separados; alumnos vale [] si no llega
        this.nombre = nombre; // Guarda el nombre del grupo
        this.#alumnos = alumnos.slice(); // Copia el array pero mantiene las mismas instancias
    } // Fin del constructor

    obtenerAprobados() { // Devuelve los alumnos aprobados
        return this.#alumnos.filter((alumno) => alumno.haAprobado()); // filter crea un array nuevo con los que cumplen
    } // Fin de obtenerAprobados

    obtenerNombres() { // Devuelve los nombres de los alumnos
        return this.#alumnos.map(({ nombre }) => nombre); // Desestructura nombre en el parámetro de la flecha
    } // Fin de obtenerNombres

    calcularMedia() { // Calcula la nota media del grupo
        if (this.#alumnos.length === 0) { // Si no hay alumnos
            return 0; // La media es cero
        } // Fin del if
        const sumaNotas = this.#alumnos.reduce((suma, { nota }) => suma + nota, 0); // Suma todas las notas
        return sumaNotas / this.#alumnos.length; // Divide la suma entre el número de alumnos
    } // Fin de calcularMedia

    hanAprobadoTodos() { // Indica si todos los alumnos han aprobado
        return this.#alumnos.every((alumno) => alumno.haAprobado()); // every devuelve true si todos cumplen (o si está vacío)
    } // Fin de hanAprobadoTodos
} // Fin de la clase Grupo

function main_ej04() { // Programa principal del ejercicio
    const ana = Alumno.crearDesdeFila([1, "Ana", 8]); // Crea a Ana desde una fila
    const luis = new Alumno(2, "Luis", 4); // Crea a Luis con el constructor
    const eva = Alumno.crearDesdeFila([3, "Eva"]); // Crea a Eva sin nota (vale 0)
    const grupo = new Grupo("DAW", [ana, luis, eva]); // Crea el grupo con esos alumnos

    console.log(Alumno.obtenerCantidadCreados()); // => 3
    console.log(String(eva)); // => "Eva: 0"
    console.log(grupo.obtenerNombres()); // => ["Ana", "Luis", "Eva"]
    console.log(grupo.obtenerAprobados().map(({ id }) => id)); // => [1]
    console.log(grupo.calcularMedia()); // => 4
    console.log(grupo.hanAprobadoTodos()); // => false

    const vacio = new Grupo("Sin matrícula"); // Crea un grupo sin alumnos
    console.log(vacio.calcularMedia()); // => 0
    console.log(vacio.hanAprobadoTodos()); // => true
    console.log(Alumno.obtenerCantidadCreados()); // => 3
} // Fin de main_ej04

main_ej04(); // Ejecuta el programa principal
