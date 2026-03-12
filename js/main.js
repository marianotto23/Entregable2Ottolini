const productos = [
  { id: 1, nombre: "Teclado mecánico", precio: 25000 },
  { id: 2, nombre: "Mouse gamer", precio: 15000 },
  { id: 3, nombre: "Auriculares", precio: 30000 },
  { id: 4, nombre: "Pad mouse XL", precio: 12000 },
  { id: 5, nombre: "Soporte monitor", precio: 22000 },
  { id: 6, nombre: "Webcam HD", precio: 21000 },
  { id: 7, nombre: "Monitor 24'", precio: 35000 },
  { id: 8, nombre: "Monitor 32' 4K", precio: 55000 },
  { id: 9, nombre: "Base notebook", precio: 18000 },
];

let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

const contenedorCatalogo = document.getElementById("catalogo");
const contenedorCarrito = document.getElementById("carrito");
const totalElemento = document.getElementById("total");
const btnVaciar = document.getElementById("btnVaciar");
const mensaje = document.getElementById("mensaje");
const contador = document.getElementById("contador");

function guardarCarrito() {
  localStorage.setItem("carrito", JSON.stringify(carrito));
}

function mostrarMensaje(texto) {
  mensaje.textContent = texto;
  mensaje.style.display = "block";

  setTimeout(() => {
    mensaje.style.display = "none";
  }, 2000);
}

function renderizarCatalogo() {
  contenedorCatalogo.innerHTML = "";

  productos.forEach((producto) => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <h3>${producto.nombre}</h3>
      <p>Precio: $${producto.precio}</p>
      <input type="number" min="1" value="1" id="cantidad-${producto.id}" class="input-cantidad">
      <button class="btn" data-id="${producto.id}">Agregar</button>
    `;

    contenedorCatalogo.appendChild(card);
  });

  const botonesAgregar = document.querySelectorAll(".btn[data-id]");
  botonesAgregar.forEach((boton) => {
    boton.addEventListener("click", agregarAlCarrito);
  });
}

function agregarAlCarrito(evento) {
  const id = Number(evento.target.dataset.id);
  const inputCantidad = document.getElementById(`cantidad-${id}`);
  const cantidad = Number(inputCantidad.value);

  if (cantidad <= 0 || isNaN(cantidad)) {
    return;
  }

  const productoEncontrado = productos.find((producto) => producto.id === id);
  const productoEnCarrito = carrito.find((item) => item.id === id);

  if (productoEnCarrito) {
    productoEnCarrito.cantidad += cantidad;
  } else {
    carrito.push({
      id: productoEncontrado.id,
      nombre: productoEncontrado.nombre,
      precio: productoEncontrado.precio,
      cantidad: cantidad
    });
  }

  guardarCarrito();
  renderizarCarrito();
  mostrarMensaje("Producto agregado al carrito");
}

function renderizarCarrito() {
  contenedorCarrito.innerHTML = "";

  if (carrito.length === 0) {
    contenedorCarrito.innerHTML = `<p class="mensaje-vacio">El carrito está vacío.</p>`;
    totalElemento.textContent = "$0";
    contador.textContent = "0";
    return;
  }

  carrito.forEach((producto) => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <h3>${producto.nombre}</h3>
      <p>Precio: $${producto.precio}</p>
      <p>Cantidad: ${producto.cantidad}</p>
      <p>Subtotal: $${producto.precio * producto.cantidad}</p>
      <button class="btn btnDanger" data-id="${producto.id}">Eliminar</button>
    `;

    contenedorCarrito.appendChild(card);
  });

  const botonesEliminar = contenedorCarrito.querySelectorAll(".btnDanger");
  botonesEliminar.forEach((boton) => {
    boton.addEventListener("click", eliminarDelCarrito);
  });

  actualizarTotal();
}

function eliminarDelCarrito(evento) {
  const id = Number(evento.target.dataset.id);
  carrito = carrito.filter((producto) => producto.id !== id);

  guardarCarrito();
  renderizarCarrito();
}

function actualizarTotal() {
  const total = carrito.reduce((acumulador, producto) => {
    return acumulador + producto.precio * producto.cantidad;
  }, 0);

  const cantidadTotal = carrito.reduce((acumulador, producto) => {
    return acumulador + producto.cantidad;
  }, 0);

  totalElemento.textContent = `$${total}`;
  contador.textContent = cantidadTotal;
}

function vaciarCarrito() {
  carrito = [];
  guardarCarrito();
  renderizarCarrito();
}

btnVaciar.addEventListener("click", vaciarCarrito);

renderizarCatalogo();
renderizarCarrito();