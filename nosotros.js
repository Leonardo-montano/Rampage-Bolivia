  // IntersectionObserver sencillo: añade .in-view cuando la sección entra
  (function(){
    const io = new IntersectionObserver((entries)=>{
      entries.forEach(e=>{
        if(e.isIntersecting) e.target.classList.add('in-view');
      });
    }, { threshold: 0.15 });

    document.querySelectorAll('.hero.sobre-nosotros .layout-box, .hero.sobre-nosotros .intro-inner')
      .forEach(el => io.observe(el));
  })();




  // Selección de elementos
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



