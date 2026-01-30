import { timeout, promesa } from "./async.js";

timeout();

ejecutar_Promesa();
async function ejecutar_Promesa() {
  const variabl_texto = await promesa();
//   console.log(variabl_texto);
}

const lectura= await promesa()
.then(respuesta=>console.log("mensaje personalizado para respuesta CORRECTA"))
.catch((err)=>{console.log("mensaje personalizado para respuesta ERRONEA")})
.finally(()=>console.log("ya termino la promesa"))
