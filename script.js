document.addEventListener('DOMContentLoaded', () => {
  // 1. LÓGICA DEL MENÚ DE 3 RAYITAS (HAMBURGUESA)
  // Busca por la clase o por el ID "nav-menu" que tienes en tu HTML
  const menuToggle = document.querySelector('.menu-toggle') || document.querySelector('.nav-toggle') || document.querySelector('.hamburger');
  const navMenu = document.getElementById('nav-menu') || document.querySelector('.nav-menu');

  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      navMenu.classList.toggle('active');
      menuToggle.classList.toggle('active');
    });
  }

  // Cierra el menú al hacer clic fuera de él
  document.addEventListener('click', (e) => {
    if (navMenu && navMenu.classList.contains('active')) {
      if (!navMenu.contains(e.target) && (!menuToggle || !menuToggle.contains(e.target))) {
        navMenu.classList.remove('active');
        if (menuToggle) menuToggle.classList.remove('active');
      }
    }
  });

  // 2. NAVEGACIÓN Y CAMBIO DE MÓDULOS DESDE EL MENÚ DESPLEGABLE
  const mainTabs = document.querySelectorAll('.main-tab-btn');
  const modulePanels = document.querySelectorAll('.module-content-panel');

  function activarModulo(modId) {
    // Normalizar ID (por si viene "modulo-1" o "mod-1")
    const cleanId = modId.replace('modulo-', 'mod-');

    mainTabs.forEach(t => {
      if (t.getAttribute('data-module') === cleanId) {
        t.classList.add('active');
      } else {
        t.classList.remove('active');
      }
    });

    modulePanels.forEach(panel => {
      if (panel.id === cleanId) {
        panel.classList.add('active');
      } else {
        panel.classList.remove('active');
      }
    });
  }

  // 3. EVENTO DE CLIC EN LOS ENLACES DEL MENÚ DESPLEGABLE
  const navLinks = document.querySelectorAll('#nav-menu a');
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const targetMod = link.getAttribute('data-target');
      if (targetMod) {
        activarModulo(targetMod);
      }

      // Cerrar menú móvil al seleccionar
      if (navMenu && navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
        if (menuToggle) menuToggle.classList.remove('active');
      }
    });
  });

  // 4. CAMBIO DE MÓDULOS PRINCIPALES (PESTAÑAS SUPERIORES 1, 2, 3, 4)
  mainTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const targetModule = tab.getAttribute('data-module');
      activarModulo(targetModule);
    });
  });

  // 5. CAMBIO DE SUBMÓDULOS Y VIDEOS EN PC
  modulePanels.forEach(panel => {
    const submoduleCards = panel.querySelectorAll('.submodule-card');
    const mainVideo = panel.querySelector('.mainDesktopVideo');
    const videoSource = panel.querySelector('.desktopVideoSource');
    const videoTitle = panel.querySelector('.desktopVideoTitle');
    const videoDesc = panel.querySelector('.desktopVideoDesc');

    submoduleCards.forEach(card => {
      card.addEventListener('click', () => {
        submoduleCards.forEach(c => c.classList.remove('active'));
        card.classList.add('active');

        const newVideo = card.getAttribute('data-video');
        const newTitle = card.getAttribute('data-title');
        const newDesc = card.getAttribute('data-desc');

        if (mainVideo && videoSource) {
          videoSource.src = newVideo;
          if (videoTitle) videoTitle.textContent = newTitle;
          if (videoDesc) videoDesc.textContent = newDesc;
          mainVideo.load();
        }
      });
    });
  });
});

// 6. FUNCIONALIDAD DEL MODAL DE VIDEO EN MÓVIL
function openVideoModal(videoSrc, title) {
  const modal = document.getElementById('videoModal');
  const modalPlayer = document.getElementById('modalVideoPlayer');
  const modalSource = document.getElementById('modalVideoSource');
  const modalTitle = document.getElementById('modalVideoTitle');

  if (modal && modalPlayer) {
    modalSource.src = videoSrc;
    if (modalTitle) modalTitle.textContent = title;
    modalPlayer.load();
    modal.style.display = 'flex';
  }
}

function closeVideoModal() {
  const modal = document.getElementById('videoModal');
  const modalPlayer = document.getElementById('modalVideoPlayer');
  if (modal) {
    modal.style.display = 'none';
    if (modalPlayer) modalPlayer.pause();
  }
}

document.getElementById('closeModalBtn')?.addEventListener('click', closeVideoModal);