function agregarAlCarrito(nombre, precio, imagen) {
  let carrito = JSON.parse(localStorage.getItem('carrito')) || [];

  // Busca si el producto ya existe
  const productoExistente = carrito.find(p => p.nombre === nombre);

  if (productoExistente) {
    if (productoExistente.cantidad >= 10) {
      mostrarPopup("❌ Solo puedes añadir un máximo de 10 unidades por producto.");
      return;
    }
    productoExistente.cantidad++;
  } else {
    carrito.push({ nombre, precio, imagen, cantidad: 1 });
  }

  localStorage.setItem('carrito', JSON.stringify(carrito));

  // Si quieres redirigir al carrito:
  window.location.href = 'carrito.html';
}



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


function mostrarPopup(mensaje) {
  // Crear overlay
  const overlay = document.createElement("div");
  overlay.className = "popup-overlay";

  // Crear caja
  const box = document.createElement("div");
  box.className = "popup-box";
  box.innerHTML = `
    <p>${mensaje}</p>
    <div style="margin-top:15px; display:flex; gap:12px; justify-content:center;">
      <button onclick="this.closest('.popup-overlay').remove()">OK</button>
      <button onclick="window.location.href='carrito.html'">Ir al Carrito</button>
    </div>
  `;

  overlay.appendChild(box);
  document.body.appendChild(overlay);
}


// RESPONSIVE


document.addEventListener("DOMContentLoaded", () => {
  const hamburger = document.querySelector(".hamburger");
  const sidebar = document.querySelector(".sidebar");
  const closeBtn = document.querySelector(".close-sidebar");
  const overlay = document.querySelector(".overlay");

  // Abrir sidebar
  hamburger.addEventListener("click", () => {
    sidebar.classList.add("active");
    overlay.classList.add("active");
    hamburger.style.display = "none"; // oculta hamburguesa
  });

  // Cerrar sidebar con X
  closeBtn.addEventListener("click", () => {
    sidebar.classList.remove("active");
    overlay.classList.remove("active");
    hamburger.style.display = "flex"; // muestra hamburguesa
  });

  // Cerrar sidebar al tocar overlay
  overlay.addEventListener("click", () => {
    sidebar.classList.remove("active");
    overlay.classList.remove("active");
    hamburger.style.display = "flex"; // muestra hamburguesa
  });
});