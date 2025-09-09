
document.addEventListener("DOMContentLoaded", () => {
  const hamburger = document.querySelector(".hamburger");
  const sidebar = document.querySelector(".sidebar");
  const closeBtn = document.querySelector(".close-sidebar");
  const overlay = document.querySelector(".overlay");

  // Abrir sidebar
  hamburger.addEventListener("click", () => {
    sidebar.classList.add("active");
    overlay.classList.add("active");
    hamburger.style.display = "none"; // ocultar botón hamburguesa
  });

  // Cerrar sidebar con X
  closeBtn.addEventListener("click", () => {
    sidebar.classList.remove("active");
    overlay.classList.remove("active");
    hamburger.style.display = "flex"; // mostrar botón hamburguesa
  });

  // Cerrar sidebar al tocar overlay
  overlay.addEventListener("click", () => {
    sidebar.classList.remove("active");
    overlay.classList.remove("active");
    hamburger.style.display = "flex"; // mostrar botón hamburguesa
  });

  // Scroll fade-in
  const faders = document.querySelectorAll(".fade-in");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add("in-view");
    });
  }, { threshold: 0.2 });
  faders.forEach(el => observer.observe(el));
});

