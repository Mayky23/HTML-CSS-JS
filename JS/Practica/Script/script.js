const entrada = document.getElementById("numero");
const contenedor = document.getElementById("tabla-numeros");
const MAXIMO = 10000; // Con tablas más grandes el navegador se queda bloqueado

document.getElementById("boton-generar").addEventListener("click", generarTabla);

// Cada botón marca los números que cumplen su condición
const botones = {
  "boton-primos": { clase: "primo", cumple: esPrimo },
  "boton-compuestos": { clase: "compuesto", cumple: (numero) => numero > 1 && !esPrimo(numero) },
  "boton-multiplos-5": { clase: "multiplo-5", cumple: (numero) => numero % 5 === 0 },
  "boton-perfectos": { clase: "perfecto", cumple: esPerfecto },
  "boton-original": { clase: null, cumple: () => false }
};

for (const [id, { clase, cumple }] of Object.entries(botones)) {
  document.getElementById(id).addEventListener("click", () => {
    contenedor.querySelectorAll("td").forEach((celda) => {
      celda.className = celda.textContent !== "" && cumple(Number(celda.textContent)) ? clase : "";
    });
  });
}

function generarTabla() {
  const numero = Number(entrada.value);

  if (!Number.isInteger(numero) || numero < 1 || numero > MAXIMO) {
    contenedor.textContent = `Escribe un número entero entre 1 y ${MAXIMO}.`;
    return;
  }

  let tabla = "<table><tr><th>Impares</th><th>Pares</th></tr>";
  for (let i = 1; i <= numero; i += 2) {
    const par = i + 1 <= numero ? i + 1 : "";
    tabla += `<tr><td>${i}</td><td>${par}</td></tr>`;
  }
  contenedor.innerHTML = tabla + "</table>";
}

// Basta con probar hasta la raíz cuadrada: si hay un divisor mayor, también hay uno menor
function esPrimo(numero) {
  for (let i = 2; i * i <= numero; i++) {
    if (numero % i === 0) return false;
  }
  return numero > 1;
}

// Un número es perfecto si es la suma de sus divisores menores que él (6 = 1 + 2 + 3)
function esPerfecto(numero) {
  let suma = 1;
  for (let i = 2; i * i <= numero; i++) {
    if (numero % i === 0) {
      suma += i;
      if (i !== numero / i) suma += numero / i;
    }
  }
  return numero > 1 && suma === numero;
}
