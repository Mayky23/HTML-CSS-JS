document.getElementById("boton-generar").addEventListener("click", function() {
  let numero = document.getElementById("numero").value;
  let tabla = "<table><tr><th>Impares</th><th>Pares</th></tr>";
  for (let i = 1; i <= numero; i++) {
    if (i % 2 === 1) {
      tabla += "<tr><td>" + i + "</td>";
    } else {
      tabla += "<td>" + i + "</td></tr>";
    }
  }

  tabla += "</table>";

  document.getElementById("tabla-numeros").innerHTML = tabla;
  let numeros = document.getElementsByTagName("td");

  function limpiarTabla() {
    for (let i = 0; i < numeros.length; i++) {
      numeros[i].classList.remove("primo", "compuesto", "multiplo-5", "perfecto");
    }
  }

  document.getElementById("boton-primos").addEventListener("click", function() {
    limpiarTabla();

    for (let i = 0; i < numeros.length; i++) {
      if (esPrimo(parseInt(numeros[i].textContent))) {
        numeros[i].classList.add("primo");
      }
    }
  });

  document.getElementById("boton-compuestos").addEventListener("click", function() {
    limpiarTabla();

    for (let i = 0; i < numeros.length; i++) {
      if (esCompuesto(parseInt(numeros[i].textContent))) {
        numeros[i].classList.add("compuesto");
      }
    }
  });

  document.getElementById("boton-multiplos-5").addEventListener("click", function() {
    limpiarTabla();

    for (let i = 0; i < numeros.length; i++) {
      if (parseInt(numeros[i].textContent) % 5 === 0) {
        numeros[i].classList.add("multiplo-5");
      }
    }
  });

  document.getElementById("boton-perfectos").addEventListener("click", function() {
    limpiarTabla();

    for (let i = 0; i < numeros.length; i++) {
      if (esPerfecto(parseInt(numeros[i].textContent))) {
        numeros[i].classList.add("perfecto");
      }
    }
  });

  document.getElementById("boton-original").addEventListener("click", function() {
    limpiarTabla();
  });

  // Función para determinar si un número es primo
  function esPrimo(numero) {

    for (let i = 2; i < numero; i++) {
      if (numero % i === 0) {
        return false;
      }
    }
    return numero !== 1;
  }

  // Función para determinar si un número es compuesto
  function esCompuesto(numero) {

    return !esPrimo(numero) && numero > 1;
  }

  // Función para determinar si un número es perfecto
  function esPerfecto(numero) {
    let suma = 0;
    
    for (let i = 1; i < numero; i++) {
      if (numero % i === 0) {
        suma += i;
      }
    }
    return suma === numero;
  }

});
