document.addEventListener("DOMContentLoaded", () => {

  // ELEMENTOS
  const sidebar = document.querySelector(".sidebar");
  const hamburger = document.querySelector(".hamburger");
  const closeBtn = document.querySelector(".close-sidebar");
  const overlay = document.querySelector(".overlay");

  // FUNCIONES
  const openSidebar = () => {
    sidebar.classList.add("active");
    overlay.classList.add("active");
  };

  const closeSidebar = () => {
    sidebar.classList.remove("active");
    overlay.classList.remove("active");
  };

  // EVENTOS
  hamburger.addEventListener("click", openSidebar);   // abrir con hamburguer
  closeBtn.addEventListener("click", closeSidebar);   // cerrar con X
  overlay.addEventListener("click", closeSidebar);    // cerrar al tocar overlay

});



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