/* Ejercicio Práctico - Clase Libro y Biblioteca
Objetivo
Modelar una biblioteca utilizando Programación Orientada a Objetos (POO) en JavaScript.

Parte 1: Clase Libro
Crear una clase Libro con las siguientes propiedades:

titulo
autor
disponible (booleano, por defecto true)
Métodos:

info(): devuelve un texto con el título, autor y si el libro está disponible o prestado.
prestar(): cambia disponible a false si está disponible.
devolver(): cambia disponible a true.
transferir(bibliotecaDestino): agrega el libro a otra biblioteca.
*/


class Libro {

  constructor(titulo, autor) {
    this.titulo = titulo
    this.autor = autor
    this.disponible = true //Lo pide por defecto PD: lo estabamos haciendo mal
  }

  info() {
    return `El libro "${this.titulo}" del autor "${this.autor}" se encuentra ${this.disponible ? "disponible" : "prestado" //No hace falta console log, usamos ternario para la condicion de prestado o disponible (lo hablamos con juli y joha)
      }`;
  }

  prestar() {
    if (this.disponible) {
      this.disponible = false;
      console.log(`Prestaste a "${this.titulo}" de ${this.autor}\n`);
    } else {
      console.log(`"${this.titulo}" ya lo prestastes\n`);
    }
  }

  /* metodo prestas con ternario :
  
  prestar() {
    this.disponible
      ? (this.disponible = false,
         console.log(`Prestaste a "${this.titulo}" de ${this.autor}\n`))
      : console.log(`"${this.titulo}" ya lo prestaste\n`);
  }
  */


  devolver() {
    this.disponible = true;
    console.log(`Devolvieron el libro "${this.titulo}" de ${this.autor}\n`);
  }



  transferir(bibliotecaDestino, bibliotecaActual) {

    //Nos aseguramos que esten las biliotecas
    if (!bibliotecaActual || !bibliotecaDestino) {
      console.warn("Falta informar alguna biblioteca"); //warn es warning , como el alert
      return;
    }

    // Evitamos duplicados 
    if (bibliotecaDestino.tieneLibro(this)) {
      console.warn(`"${this.titulo}" ya existe en ${bibliotecaDestino.nombre}`);
      return;
    }

    bibliotecaActual.quitarLibro(this); //Esto no lo pidio, pero cuando listamos queda duplicado de la bilioteca original a la destino
    bibliotecaDestino.agregarLibro(this);

    console.log(`"${this.titulo}" fue transferido de ${bibliotecaActual.nombre} a ${bibliotecaDestino.nombre}\n`);
  }


  /* aca se puede hacer como la consigna, solo que considero que si es transferencia no debe estar en las dos bibliotecas, en ese caso es una copia pero si quieren seguir consigna sin volverse locos seria asi 
  
    transferir(bibliotecaDestino) {
      bibliotecaDestino.agregarLibro(this);
      console.log(`"${this.titulo}" fue agregado a ${bibliotecaDestino.nombre}\n`);
    }
  
  */

}




/*
Parte 2: Clase Biblioteca
Crear una clase Biblioteca con:

Propiedad nombre
Propiedad libros (un array vacío al inicio)
Métodos:

agregarLibro(libro): agrega un objeto Libro al array de la biblioteca.
listarLibros(): muestra en consola todos los títulos de los libros de la biblioteca.
*/


class Biblioteca {

  constructor(nombre) {

    this.nombre = nombre
    this.libros = new Array(); // no definimos el array libros porque no lo inicializamos al instancear , lo creamos vacio como lo pide, cada biblioteca al crearse estaria vacia

  }

  agregarLibro(libro) {
    this.libros.push(libro);
    console.log(`"${libro.titulo}" se agrego correctamente a biblioteca ${this.nombre}\n`);
  }


  quitarLibro(libro) {
    const idx = this.libros.indexOf(libro);
    if (idx !== -1) {
      this.libros.splice(idx, 1);
    }
  }

  //Esto lo usamos para evitar los duplicados
  tieneLibro(libro) {
    return this.libros.includes(libro);
  }


  listarLibros() {
    console.log(`Biblioteca: ${this.nombre}`);

    this.libros.forEach((libro, i) => {  // el callback de foreach recibe hasta 3 parámetros en un orden :valor , i(de indice) y arrayOriginal (por si lo modificamos en el recorrido)

      console.log(`${i + 1}. ${libro.info()}`);

    })

    console.log("\n")
  }


}







/*
Ejemplo de uso esperado
Crear dos libros.
Crear dos bibliotecas distintas.
Agregar los libros a una biblioteca.
Prestar un libro y verificar que ya no está disponible.
Transferir un libro de una biblioteca a otra.
Listar los libros de cada biblioteca para ver los cambios.
*/


//Instanceamos los libros
const libro1 = new Libro("Cien años de soledad", "Gabriel García Márquez");
const libro2 = new Libro("El Hobbit", "J.R.R. Tolkien");


//Instanceamos los biblioteca
const biblioteca1 = new Biblioteca("Alejandria");
const biblioteca2 = new Biblioteca("Pérgamo");


//Listamos las bibliotecas para ver si tienen libres
biblioteca1.listarLibros();
biblioteca2.listarLibros();


//Agregamos los dos libros a la bilioteca 1
biblioteca1.agregarLibro(libro1)
biblioteca1.agregarLibro(libro2)


//Lo prestamos a un lector 
libro1.prestar()

//Verificamos si lo tenemos o no
console.log(`Estado de "${libro1.titulo}" es : ${libro1.disponible}\n`)

//Y lo transfermos a la bibliteca 2, le cabio porque se lo habiamos prestado a alguien
libro1.transferir(biblioteca2, biblioteca1)
//libro1.transferir(biblioteca2); (si seguimos consigna literalmente va este) 


//Lo listamos
biblioteca1.listarLibros();

biblioteca2.listarLibros();