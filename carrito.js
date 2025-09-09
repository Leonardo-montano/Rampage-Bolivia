function mostrarCarrito() {
  const contenedor = document.getElementById('Layout-2-producto');
  const botonCarritoId = "btn-ir-carrito";
  let carrito = JSON.parse(localStorage.getItem('carrito')) || [];

  // Contenedor vacío
  if (carrito.length === 0) {
    contenedor.innerHTML = `
      <div style="text-align: center; margin-top: 160px;">
      <p style="
        font-family: 'CreatoDisplay';
        font-size: 70px;
        line-height: 1.1;  
        color: white;
        -webkit-background-clip: text;
        background-clip: text;
        margin-bottom: 20px;
      ">
        TU CARRITO ESTÁ VACÍO
      </p>
      <a href="tienda.html" class="btn-tienda">
        Ir a la tienda 
        <span class="icon-flecha"><i class="fas fa-arrow-right"></i></span>
      </a>
    </div>
    `;




    
    // Eliminamos botón fijo si existía
    const botonExistente = document.getElementById("contenedor-botones-carrito");
    if (botonExistente) botonExistente.remove();
    return;
  }

  // Productos en el carrito
  let html = '';
  carrito.forEach((producto, index) => {
    let totalProducto = producto.precio * producto.cantidad;
    html += `
      <div class="producto-carrito">
        <img src="${producto.imagen}" alt="${producto.nombre}">
        <h3>${producto.nombre}</h3>
        <p class="precio">Precio: Bs. ${totalProducto}</p>
        <div class="cantidad-controles">
          <button onclick="cambiarCantidad(${index}, -1)">-</button>
          <span>${producto.cantidad}</span>
          <button onclick="cambiarCantidad(${index}, 1)">+</button>
        </div>
        <button class="eliminar" onclick="eliminarProducto(${index})">Eliminar</button>
      </div>
    `;
  });

  contenedor.innerHTML = html;

  // Eliminamos contenedor de botones si ya existía
  const contenedorExistente = document.getElementById("contenedor-botones-carrito");
  if (contenedorExistente) contenedorExistente.remove();

  // Contenedor de botones fijo con ambos botones
  const contenedorBotones = document.createElement("div");
  contenedorBotones.className = "contenedor-botones-carrito";
  contenedorBotones.id = "contenedor-botones-carrito";
  contenedorBotones.style.position = "fixed";
  contenedorBotones.style.bottom = "20px";
  contenedorBotones.style.transform = "translateX(-50%)";
  contenedorBotones.style.display = "flex";
  contenedorBotones.style.gap = "20px";
  contenedorBotones.style.zIndex = "999";
  contenedorBotones.style.justifyContent = "space-between"; // <- clave para separar botones
  contenedorBotones.style.zIndex = "999";

  // Botón Ir a Pagar
  const btnPagar = document.createElement("button");
  btnPagar.id = botonCarritoId;
  btnPagar.className = "btn-ir-carrito" ;
  btnPagar.innerHTML = 'Ir a Pagar<i class="fas fa-money-bill-wave"></i></span>';
btnPagar.onclick = () => {
  let carrito = JSON.parse(localStorage.getItem('carrito')) || [];

  if (carrito.length === 0) {
    const contenedorExistente = document.getElementById("contenedor-botones-carrito");
if (contenedorExistente) contenedorExistente.remove();
    return;
  }

  // Armamos el mensaje dinámico
  let mensaje = "COMPRA RAMPAGE%0A%0A";
  carrito.forEach((producto, index) => {
    mensaje += `${index + 1}. ${producto.nombre} x${producto.cantidad} - Bs.${producto.precio * producto.cantidad}%0A`;
  });

  // Total de la compra
  let total = carrito.reduce((acc, p) => acc + p.precio * p.cantidad, 0);
  mensaje += `%0A TOTAL: Bs.${total}`;

  // Abrir WhatsApp con el mensaje
  window.open(`https://wa.me/59174636202?text=${mensaje}`, "_blank");
  };

  // Botón Volver a la Tienda
  const btnTienda = document.createElement("a");
  btnTienda.href = "tienda.html";
  btnTienda.className = "btn-ir-carrito";
  btnTienda.innerHTML = 'Volver a la Tienda<i class="fas fa-shopping-cart"></i></span>';

  // Agregamos ambos al contenedor
  contenedorBotones.appendChild(btnPagar);
  contenedorBotones.appendChild(btnTienda);

  document.body.appendChild(contenedorBotones);
}

function cambiarCantidad(index, cambio) {
  let carrito = JSON.parse(localStorage.getItem('carrito')) || [];
  if (!carrito[index]) return;

  carrito[index].cantidad += cambio;

  // Limitar de 1 a 10 unidades
  if (carrito[index].cantidad < 1) carrito[index].cantidad = 1;
  if (carrito[index].cantidad > 10) carrito[index].cantidad = 10;

  localStorage.setItem('carrito', JSON.stringify(carrito));
  mostrarCarrito();
}

function eliminarProducto(index) {
  let carrito = JSON.parse(localStorage.getItem('carrito')) || [];
  carrito.splice(index, 1);
  localStorage.setItem('carrito', JSON.stringify(carrito));
  mostrarCarrito();
}

window.onload = mostrarCarrito;



  document.addEventListener("DOMContentLoaded", () => {
    const faders = document.querySelectorAll(".fade-in");

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          // Si quieres que se repita al volver a scrollear hacia arriba, quita esta línea:
          // observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 }); // 20% visible para activarse

    faders.forEach(el => observer.observe(el));
  });

// ELEMENTOS
const hamburguer = document.getElementById("hamburguer");
const sidebar = document.querySelector(".sidebar");
const overlay = document.getElementById("overlay");
const closeSidebar = document.getElementById("closeSidebar");

// ABRIR SIDEBAR
hamburguer.addEventListener("click", () => {
  sidebar.classList.add("open");
  overlay.classList.add("active");
});

// CERRAR SIDEBAR
closeSidebar.addEventListener("click", () => {
  sidebar.classList.remove("open");
  overlay.classList.remove("active");
});

// CERRAR AL HACER CLICK EN OVERLAY
overlay.addEventListener("click", () => {
  sidebar.classList.remove("open");
  overlay.classList.remove("active");
});
