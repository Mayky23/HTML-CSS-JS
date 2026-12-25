const contenedorJuego = document.getElementById("container_game");
const botonJugar = document.getElementById("botonJugar");
const botonReiniciar = document.getElementById("botonReiniciar");
const puntajeElemento = document.getElementById("puntaje");
const recordElemento = document.getElementById("record");
const mensaje = document.getElementById("mensaje");

const caja = 20; // Tamaño de cada caja en píxeles
const tamanoLienzo = 20; // Cajas por lado
const velocidad = 220; // Milisegundos entre movimientos

// Cuánto se mueve la cabeza en cada dirección
const direcciones = {
  IZQUIERDA: { x: -1, y: 0 },
  ARRIBA: { x: 0, y: -1 },
  DERECHA: { x: 1, y: 0 },
  ABAJO: { x: 0, y: 1 }
};

const teclas = {
  ArrowLeft: "IZQUIERDA",
  ArrowUp: "ARRIBA",
  ArrowRight: "DERECHA",
  ArrowDown: "ABAJO"
};

let serpiente = [];
let comida = { x: 0, y: 0 };
let puntaje = 0;
let direccion = "ARRIBA"; // Dirección del último movimiento
let siguienteDireccion = "ARRIBA"; // La que se ha pedido para el próximo
let juego = null; // Intervalo del juego. null = parado

function leerRecord() {
  return Number(localStorage.getItem("record")) || 0;
}

function sonOpuestas(a, b) {
  return direcciones[a].x + direcciones[b].x === 0 && direcciones[a].y + direcciones[b].y === 0;
}

function cambiarDireccion(nueva) {
  // Se compara con el último movimiento: así, dos teclas muy seguidas no hacen que choque consigo misma.
  if (juego !== null && !sonOpuestas(nueva, direccion)) siguienteDireccion = nueva;
}

function ocupa(posicion) {
  return serpiente.some((segmento) => segmento.x === posicion.x && segmento.y === posicion.y);
}

// Coloca la comida en una casilla libre. Devuelve false si ya no queda ninguna.
function colocarComida() {
  const libres = [];
  for (let x = 0; x < tamanoLienzo; x++) {
    for (let y = 0; y < tamanoLienzo; y++) {
      if (!ocupa({ x, y })) libres.push({ x, y });
    }
  }
  if (libres.length === 0) return false;
  comida = libres[Math.floor(Math.random() * libres.length)];
  return true;
}

function dibujarPieza(posicion, clase) {
  const pieza = document.createElement("div");
  pieza.className = clase;
  // En porcentajes, para que el tablero se adapte a la pantalla
  pieza.style.left = (posicion.x / tamanoLienzo) * 100 + "%";
  pieza.style.top = (posicion.y / tamanoLienzo) * 100 + "%";
  return pieza;
}

function dibujar() {
  contenedorJuego.replaceChildren(
    ...serpiente.map((segmento) => dibujarPieza(segmento, "segmento")),
    dibujarPieza(comida, "comida")
  );
  puntajeElemento.textContent = puntaje;
}

function mover() {
  direccion = siguienteDireccion;
  const cabeza = {
    x: serpiente[0].x + direcciones[direccion].x,
    y: serpiente[0].y + direcciones[direccion].y
  };
  const come = cabeza.x === comida.x && cabeza.y === comida.y;

  // La cola se aparta antes de comprobar el choque: su casilla queda libre en este movimiento.
  if (!come) serpiente.pop();

  const fuera = cabeza.x < 0 || cabeza.y < 0 || cabeza.x >= tamanoLienzo || cabeza.y >= tamanoLienzo;
  if (fuera || ocupa(cabeza)) {
    terminar("GAME OVER");
    return;
  }

  serpiente.unshift(cabeza);
  if (come) {
    puntaje++;
    if (!colocarComida()) {
      dibujar();
      terminar("¡HAS GANADO!");
      return;
    }
  }
  dibujar();
}

function terminar(texto) {
  clearInterval(juego);
  juego = null;
  mensaje.textContent = texto;
  if (puntaje > leerRecord()) localStorage.setItem("record", puntaje);
  recordElemento.textContent = leerRecord();
}

function iniciarJuego() {
  clearInterval(juego); // Si ya había una partida, no pueden quedar dos a la vez
  serpiente = [{ x: 10, y: 10 }];
  puntaje = 0;
  direccion = siguienteDireccion = "ARRIBA";
  mensaje.textContent = "";
  colocarComida();
  dibujar();
  juego = setInterval(mover, velocidad);
}

botonJugar.addEventListener("click", () => {
  if (juego === null) iniciarJuego();
});
botonReiniciar.addEventListener("click", iniciarJuego);

document.addEventListener("keydown", (evento) => {
  if (!(evento.key in teclas)) return;
  evento.preventDefault(); // Las flechas no mueven la página
  cambiarDireccion(teclas[evento.key]);
});

// En el móvil se juega deslizando el dedo
let inicioToque = null;
contenedorJuego.addEventListener("pointerdown", (evento) => {
  inicioToque = { x: evento.clientX, y: evento.clientY };
});
contenedorJuego.addEventListener("pointerup", (evento) => {
  if (inicioToque === null) return;
  const x = evento.clientX - inicioToque.x;
  const y = evento.clientY - inicioToque.y;
  inicioToque = null;
  if (Math.max(Math.abs(x), Math.abs(y)) < 20) return;
  if (Math.abs(x) > Math.abs(y)) cambiarDireccion(x > 0 ? "DERECHA" : "IZQUIERDA");
  else cambiarDireccion(y > 0 ? "ABAJO" : "ARRIBA");
});

recordElemento.textContent = leerRecord();
mensaje.textContent = "Pulsa PLAY";
