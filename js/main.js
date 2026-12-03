//ejercicio 1//

/*
let suma = 0
for (let i = 1; i <= 100; i++) {
    suma += i
}
console.log("la suma de enteros " + suma)
*/
/*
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

// ej 3 conectando la  funcion con la interfaz html

// 1. Tu función lógica
    function tablaMultiplicar(numero) {
      if (typeof numero !== "number" || isNaN(numero)) {
        return ["Error: Introduce un número válido"];
      }

      let mostrarTabla = [];
      for (let i = 1; i <= 10; i++) {
        mostrarTabla.push(`${numero} x ${i} = ${numero * i}`);
      }
      return mostrarTabla;
    }

    // 2. Captura de elementos del DOM
    const inputNumero = document.getElementById("inputNumero");
    const btnGenerar = document.getElementById("btnGenerar");
    const listaResultado = document.getElementById("resultadoTabla");

    // 3. Evento del botón
    btnGenerar.addEventListener("click", function() {
      const num = parseFloat(inputNumero.value);
      const tabla = tablaMultiplicar(num);

      // Limpiamos la lista anterior antes de generar la nueva
      listaResultado.innerHTML = "";

      // Recorremos el array devuelto y creamos un <li> por cada elemento
      tabla.forEach(function(linea) {
        const li = document.createElement("li");
        li.textContent = linea;
        listaResultado.appendChild(li);
      });
    });
//ejercicio 3 para tabla de mas de 10 con truco,
//porque si le pongo la condicion i<=numero y le paso el valor 11
//  me da la tabla hasta 11x11 y no interesa, trucazo pasar un segundo parametro
*/
// ejercicio 4
/*
function cuentaAtras() {
  
  for (let i = 10; i >= 1; i--) {
    console.log(i);
  };
};
cuentaAtras();
*/
//ejercicio 4 con array
/*
function cuentaRegresiva() {
  let resultado = []; //dentro de la funcion pero fuera del bucle declaro array vacio
  for (let i = 10; i >= 1; i--) {
    resultado.push(i); // se añade i en cada vuelta al array
  }
  return resultado; // devuelve el array al terminar
}
console.log(cuentaRegresiva());
*/
//ejercicio 5

function factorialNumero(num) {
  let resultado = 1;
  for (let i = num; i >= 1; i--) { //recorremos desde num hacia atras hasta 1
    resultado = resultado * i; //acumulo la multiplicacion
  }
  return resultado; //devuelve total
};
console.log(factorialNumero(5));
