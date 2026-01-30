export async function timeout() {
  setTimeout(() => {
    console.log("tiempo de 5 segundos");
  }, 5000);
}

const bandera = false;

export function promesa() {
  return new Promise((resolve, reject) => {
    if (bandera) {
      resolve("todo bien");
    } else {
      reject("todo salio mal");
    }
   
  });
}
