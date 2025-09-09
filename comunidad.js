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



  document.addEventListener("DOMContentLoaded", () => {
  const sidebar = document.querySelector('.sidebar');
  const hamburger = document.createElement('div');
  const overlay = document.createElement('div');
  const closeBtn = document.createElement('span');

  // Crear botón hamburguesa
  hamburger.classList.add('hamburger');
  hamburger.innerHTML = '<i class="fas fa-bars"></i>';
  document.body.appendChild(hamburger);

  // Crear overlay
  overlay.classList.add('overlay');
  document.body.appendChild(overlay);

  // Crear botón X dentro del sidebar
  closeBtn.classList.add('close-sidebar');
  closeBtn.innerHTML = '<i class="fas fa-times"></i>';
  sidebar.appendChild(closeBtn);

  // Abrir sidebar
  hamburger.addEventListener('click', () => {
    sidebar.classList.add('active');
    overlay.classList.add('active');
  });

  // Cerrar sidebar
  overlay.addEventListener('click', () => {
    sidebar.classList.remove('active');
    overlay.classList.remove('active');
  });

  closeBtn.addEventListener('click', () => {
    sidebar.classList.remove('active');
    overlay.classList.remove('active');
  });
});