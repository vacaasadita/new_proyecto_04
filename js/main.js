const productosArray = [
  /* abrigos */
  {
    id: "abrigo-01",
    titulo: "abrigo 01",
    imagen: "./img/abrigos/01.jpg",
    categoria: { nombre: "abrigos", id: "abrigos" },
    precio: 100,
  },
  {
    id: "abrigo-02",
    titulo: "abrigo 02",
    imagen: "./img/abrigos/02.jpg",
    categoria: { nombre: "abrigos", id: "abrigos" },
    precio: 200,
  },
  {
    id: "abrigo-03",
    titulo: "abrigo 03",
    imagen: "./img/abrigos/03.jpg",
    categoria: { nombre: "abrigos", id: "abrigos" },
    precio: 300,
  },
  {
    id: "abrigo-04",
    titulo: "abrigo 04",
    imagen: "./img/abrigos/04.jpg",
    categoria: { nombre: "abrigos", id: "abrigos" },
    precio: 400,
  },
  {
    id: "abrigo-05",
    titulo: "abrigo 05",
    imagen: "./img/abrigos/05.jpg",
    categoria: { nombre: "abrigos", id: "abrigos" },
    precio: 500,
  },
  /* camisetas */
  {
    id: "camiseta-01",
    titulo: "Camiseta 01",
    imagen: "./img/camisetas/01.jpg",
    categoria: { nombre: "camisetas", id: "camisetas" },
    precio: 100,
  },
  {
    id: "camiseta-02",
    titulo: "camiseta 02",
    imagen: "./img/camisetas/02.jpg",
    categoria: { nombre: "camisetas", id: "camisetas" },
    precio: 200,
  },
  {
    id: "camiseta-03",
    titulo: "camiseta 03",
    imagen: "./img/camisetas/03.jpg",
    categoria: { nombre: "camisetas", id: "camisetas" },
    precio: 300,
  },
  {
    id: "camiseta-04",
    titulo: "camiseta 04",
    imagen: "./img/camisetas/04.jpg",
    categoria: { nombre: "camisetas", id: "camisetas" },
    precio: 400,
  },
  {
    id: "camiseta-05",
    titulo: "camiseta 05",
    imagen: "./img/camisetas/05.jpg",
    categoria: { nombre: "camisetas", id: "camisetas" },
    precio: 500,
  },
  {
    id: "camiseta-06",
    titulo: "camiseta 06",
    imagen: "./img/camisetas/06.jpg",
    categoria: { nombre: "camisetas", id: "camisetas" },
    precio: 600,
  },
  {
    id: "camiseta-07",
    titulo: "camiseta 07",
    imagen: "./img/camisetas/07.jpg",
    categoria: { nombre: "camisetas", id: "camisetas" },
    precio: 700,
  },
  {
    id: "camiseta-08",
    titulo: "camiseta 08",
    imagen: "./img/camisetas/08.jpg",
    categoria: { nombre: "camisetas", id: "camisetas" },
    precio: 800,
  },
  /* pantalones */
  {
    id: "pantalones-01",
    titulo: "pantalon 01",
    imagen: "./img/pantalones/01.jpg",
    categoria: { nombre: "pantalones", id: "pantalones" },
    precio: 100,
  },
  {
    id: "pantalones-02",
    titulo: "pantalon 02",
    imagen: "./img/pantalones/02.jpg",
    categoria: { nombre: "pantalones", id: "pantalones" },
    precio: 200,
  },
  {
    id: "pantalones-03",
    titulo: "pantalon 03",
    imagen: "./img/pantalones/03.jpg",
    categoria: { nombre: "pantalones", id: "pantalones" },
    precio: 100,
  },
  {
    id: "pantalones-04",
    titulo: "pantalon 04",
    imagen: "./img/pantalones/04.jpg",
    categoria: { nombre: "pantalones", id: "pantalones" },
    precio: 100,
  },
  {
    id: "pantalones-05",
    titulo: "pantalon 05",
    imagen: "./img/pantalones/05.jpg",
    categoria: { nombre: "pantalones", id: "pantalones" },
    precio: 100,
  }
];

const contenedorProductos = document.querySelector("#contenedor-productos");
const botonCategoria = document.querySelectorAll(".boton-categoria");
const tituloPrincipal = document.querySelector("#titulo-principal");
let botonAgregar = document.querySelector(".producto-agregar");
const numerito = document.querySelector("#numerito");

function cargarProductos(productosElegidos) {
  contenedorProductos.innerHTML = "";

  productosElegidos.forEach(producto => {
    const div = document.createElement("div");
    div.classList.add("producto");
    div.innerHTML = `
      <img class="producto-imagen" src="${producto.imagen}" alt="${producto.titulo}">
      <div class="producto-detalles">
        <h3 class="producto-nombre">${producto.titulo}</h3>
        <p class="producto-precio">S/${producto.precio}</p>
        <button class="producto-agregar" id="${producto.id}">Agregar</button>
      </div>
    `;
    contenedorProductos.append(div);
  });

  actualizarBotonesAgregar();
}

cargarProductos(productosArray);

botonCategoria.forEach(boton => {
  boton.addEventListener("click", (e) =>{
    botonCategoria.forEach(boton => boton.classList.remove("active"));
    e.currentTarget.classList.add("active");

    if (e.currentTarget.id != "todos") {
      const productoCategoria = productosArray.find(prod => prod.categoria.id === e.currentTarget.id);
      tituloPrincipal.innerText = productoCategoria.categoria.nombre;

      const productosBoton = productosArray.filter(prod => prod.categoria.id === e.currentTarget.id);
      cargarProductos(productosBoton);
    } else {
      tituloPrincipal.innerText = "Todos los productos";
      cargarProductos(productosArray);
    }
  });
});

function actualizarBotonesAgregar() {
  botonAgregar = document.querySelectorAll(".producto-agregar");

  botonAgregar.forEach(boton =>{
    boton.addEventListener("click", agregarAlCarrito);
  });
}

let productosEnCarrito;

let productosEnCarritoLS = localStorage.getItem("productos-en-carrito");

if (productosEnCarritoLS) {
  productosEnCarrito = JSON.parse(productosEnCarritoLS);
  actualizarNumerito();
} else {
  productosEnCarrito = [];
}

function agregarAlCarrito(e) {
  const idBoton = e.currentTarget.id;
  const productoAgregado = productosArray.find(prod => prod.id === idBoton);

  if(productosEnCarrito.some(prod => prod.id === idBoton)) {
    const index = productosEnCarrito.findIndex(prod => prod.id === idBoton);
    productosEnCarrito[index].cantidad++;
  } else {
    productoAgregado.cantidad = 1;
    productosEnCarrito.push(productoAgregado);
  }

  actualizarNumerito();
  localStorage.setItem("productos-en-carrito", JSON.stringify(productosEnCarrito));
}

function actualizarNumerito() {
  let nuevoNumerito = productosEnCarrito.reduce((acc, prod) => acc + prod.cantidad, 0);
  numerito.innerText = nuevoNumerito;
}
