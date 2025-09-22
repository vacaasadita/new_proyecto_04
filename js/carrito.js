let productosEnCarrito = JSON.parse(localStorage.getItem("productos-en-carrito")) || [];

const contenedorCarritoVacio = document.querySelector("#carrito-vacio");
const contenedorProductos = document.querySelector("#carrito-productos");
const contenedorCarritoAcciones = document.querySelector("#carrito-acciones");
const contenedorCarritoComprado = document.querySelector("#carrito-comprado");
let botonesEliminar = document.querySelectorAll(".carrito-producto-eliminar");
const botonVaciar = document.querySelector("#carrito-acciones-vaciar");
const contenedorTotal = document.querySelector("#total"); // <-- usar este

function cargarProductosCarrito(){
  if(productosEnCarrito && productosEnCarrito.length > 0) {
    contenedorCarritoVacio.classList.add("disable");
    contenedorProductos.classList.remove("disable");
    contenedorCarritoAcciones.classList.remove("disable");
    contenedorCarritoComprado.classList.add("disable");
    
    contenedorProductos.innerHTML = "";

    productosEnCarrito.forEach(producto => {
      const div = document.createElement("div");
      div.classList.add("carrito-producto");
      div.innerHTML = `
        <img class="carrito-producto-imagen" src="${producto.imagen}" alt="${producto.titulo}">
        <div class="carrito-producto-nombre">
          <small>Titulo</small>
          <h3>${producto.titulo}</h3>
        </div>
        <div class="carrito-producto-cantidad">
          <small>Cantidad</small>
          <p>${producto.cantidad}</p>
        </div>
        <div class="carrito-producto-precio">
          <small>Precio</small>
          <p>S/${producto.precio}</p>
        </div>
        <div class="carrito-producto-subtotal">
          <small>Subtotal</small>
          <p>S/${producto.precio * producto.cantidad}</p>
        </div>
        <button class="carrito-producto-eliminar" id="${producto.id}">
          <i class="bi bi-trash-fill"></i>
        </button>
      `;
      contenedorProductos.append(div);
    });

  } else {
    contenedorCarritoVacio.classList.remove("disable");
    contenedorProductos.classList.add("disable");
    contenedorCarritoAcciones.classList.add("disable");
    contenedorCarritoComprado.classList.add("disable");
  }

  actualizarBotonesEliminar();
  actualizarTotal(); // <- llamar al final para actualizar el total mostrado
}

cargarProductosCarrito();

function actualizarBotonesEliminar() {
  botonesEliminar  = document.querySelectorAll(".carrito-producto-eliminar");
  botonesEliminar.forEach(boton =>{ 
    boton.addEventListener("click", eliminarDelCarrito);
  });
}

function eliminarDelCarrito(e) {
  const idBoton = e.currentTarget.id;
  const index = productosEnCarrito.findIndex(prod => prod.id === idBoton);

  if (index === -1) return; // protección: si no encontró, no borres nada accidentalmente

  productosEnCarrito.splice(index, 1);
  localStorage.setItem("productos-en-carrito", JSON.stringify(productosEnCarrito));

  cargarProductosCarrito(); // ya actualiza total dentro
}

if (botonVaciar) botonVaciar.addEventListener("click", vaciarCarrito); // proteger si el selector no existe

function vaciarCarrito() {
  productosEnCarrito.length = 0;
  localStorage.setItem("productos-en-carrito", JSON.stringify(productosEnCarrito));
  cargarProductosCarrito();
}

function actualizarTotal() {
  const totalCalculado = productosEnCarrito.reduce((acc, producto) => {
    const precio = Number(producto.precio) || 0;
    const cantidad = Number(producto.cantidad) || 0;
    return acc + (precio * cantidad);
  }, 0);

  if (contenedorTotal) contenedorTotal.innerText = `S/${totalCalculado.toFixed(2)}`;
}
