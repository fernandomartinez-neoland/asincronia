import { timeout, promesa } from "./async.js";

timeout();

ejecutar_Promesa();

// cuando queremos leer una promesa dentro de una funcion, esta al momento de ser declarada, debe de llevar la palabra reservada "async" antes de la palabra reservada "function"
async function ejecutar_Promesa() {
    // para poder leer correctamente el valor que retorna una promesa, debemos usar OBLIGATORIAMENTE la palabra reservada "await", de lo contrario nos devolvera un mensaje dificil de manejar que no nos servira correctamente para nada de lo que queramos hacer
  const variabl_texto = await promesa();
//   console.log(variabl_texto);
}

// tambien podemos leer promesas sin estar dentro de una funcion, para eso solo usamos la palabra reservada "await"
// a veces le asignaremos este await a una variable, a veces no, todo depende de lo que necesitemos hacer con la respuesta de la promesa
 await promesa()
.then(respuesta=>console.log("mensaje personalizado para respuesta CORRECTA"))
.catch((err)=>{console.log("mensaje personalizado para respuesta ERRONEA")})
.finally(()=>console.log("ya termino la promesa"))
