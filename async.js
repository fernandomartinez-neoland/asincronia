export function timeout() {
    // el set timeout en si es una funcion asincrona ya que estas se caracteriza porque estas responden a su ritmo ignorando la cascada y a su vez la cascada les permite ejecutarse por su cuenta, evitando interrumpir el flujo del codigo
  setTimeout(() => {
    console.log("tiempo de 5 segundos");
  }, 5000);
}

// aqui declaramos una funcion que va a servir para controlar la respuesta de la promesa
const bandera = false;

export function promesa() {
    // aqui retornamos una promesa usando la palabra reservada "new" seguido de "Promise", este a su vez continua con un parentesis el cual contiene una funcion de flecha
    // la funcion de flecha que contiene el promise resive 2 parametros que seran el resolve y el reject (pueden tener el nombre que ustedes quieran pero por regla no escrita se usa resolve y reject)
    
    
  return new Promise((resolve, reject) => {
    if (bandera) {
        // el resolve se usa para representar la correcta ejecucion del codigo o mas bien para dar una respuesta satisfactoria de la funcion, generalmente se le coloca entre parentesis un mensaje de respuesta
      resolve("todo bien");
    } else {
        // el reject se usa para dar una respuesta de error al solicitante de la promesa, que en este caso seria a quien llama a la funcion que la contiene
      reject("todo salio mal");
    }
   
  });
}
