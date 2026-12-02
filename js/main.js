//ejercicio 1//

/*
let suma = 0
for (let i = 1; i <= 100; i++) {
    suma += i
}
console.log("la suma de enteros " + suma)
*/
function sumarDeUnoACien() {


    let suma = 0;
    for (let i = 1; i <= 100; i++) {
        suma = suma + i;
    }
    return suma;
}
console.log(sumarDeUnoACien());
//ejercicio 2//

function mostrarPares(limite) {
  let pares = []; // declaro variable array de pares

  for (let i = 1; i <= limite; i++) {
    // si el resto de i/2 es par
    if (i % 2 === 0) {
      pares.push(i); // .push para añadir al array
    }
    //si no nada el bucle continua
  }

  return pares; // Devolvemos el array con todos los pares encontrados
}

console.log(mostrarPares(20));

//ejercicio 3

function tablaMultiplicar(numero) {
  let mostrarTabla = []; // 1. Inicializas el array vacio

  for (let i = 1; i <= 10; i++) { // 2. Bucle del 1 al 10
    // 3. Añades el resultado al array en cada vuelta (sin return)
    mostrarTabla.push(`${numero} x ${i} = ${numero * i}`); 
  }

  return mostrarTabla; // 4. Devuelves el array YA COMPLETO fuera del bucle
}

//console.log(tablaMultiplicar(5));