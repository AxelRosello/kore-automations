document.addEventListener('DOMContentLoaded', () => {
  const navMenu = document.getElementById('nav-menu');
  const modulosBtn = document.getElementById('modulosDropdownBtn');
  const hamburgerBtn = document.getElementById('hamburger');

  // Función para alternar el menú
  function toggleMenu(e) {
    if (e) e.stopPropagation();
    if (navMenu) {
      navMenu.classList.toggle('active');
    }
    if (hamburgerBtn) {
      hamburgerBtn.classList.toggle('active');
    }
  }

  // Escuchar clics en ambos botones
  if (modulosBtn) modulosBtn.addEventListener('click', toggleMenu);
  if (hamburgerBtn) hamburgerBtn.addEventListener('click', toggleMenu);

  // Cerrar el menú al hacer clic fuera de él
  document.addEventListener('click', (e) => {
    if (navMenu && navMenu.classList.contains('active')) {
      if (!navMenu.contains(e.target) && (!modulosBtn || !modulosBtn.contains(e.target)) && (!hamburgerBtn || !hamburgerBtn.contains(e.target))) {
        navMenu.classList.remove('active');
        if (hamburgerBtn) hamburgerBtn.classList.remove('active');
      }
    }
  });

  // Navegación y cambio de módulos
  const mainTabs = document.querySelectorAll('.main-tab-btn');
  const modulePanels = document.querySelectorAll('.module-content-panel');

  function activarModulo(modId) {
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
        // Pausar video si se cambia de pestaña de módulo
        const panelVideo = panel.querySelector('.mainDesktopVideo');
        if (panelVideo) panelVideo.pause();
      }
    });
  }

  // Clics en enlaces del menú (Móviles y PC)
  const navLinks = document.querySelectorAll('#nav-menu a, .dropdown-item');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      const targetMod = link.getAttribute('data-target');
      if (targetMod) {
        activarModulo(targetMod);
      }
      if (navMenu) {
        navMenu.classList.remove('active');
      }
      if (hamburgerBtn) {
        hamburgerBtn.classList.remove('active');
      }
    });
  });

  // Clics en las pestañas principales del cuerpo de la página
  mainTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const targetModule = tab.getAttribute('data-module');
      activarModulo(targetModule);
    });
  });

  // Reproductor de video en versión Escritorio (PC)
  modulePanels.forEach(panel => {
    const submoduleCards = panel.querySelectorAll('.submodule-card');
    const mainVideo = panel.querySelector('.mainDesktopVideo');
    const videoSource = panel.querySelector('.desktopVideoSource');
    const videoTitle = panel.querySelector('.desktopVideoTitle');
    const videoDesc = panel.querySelector('.desktopVideoDesc');
    const placeholderBox = panel.querySelector('.video-placeholder-box');

    submoduleCards.forEach(card => {
      card.addEventListener('click', () => {
        submoduleCards.forEach(c => c.classList.remove('active'));
        card.classList.add('active');

        const newVideo = (card.getAttribute('data-video') || '').trim();
        const newTitle = card.getAttribute('data-title') || '';
        const newDesc = card.getAttribute('data-desc') || '';

        if (videoTitle) videoTitle.textContent = newTitle;
        if (videoDesc) videoDesc.textContent = newDesc;

        if (mainVideo) {
          if (newVideo) {
            mainVideo.style.display = 'block';
            if (placeholderBox) placeholderBox.style.display = 'none';
            if (videoSource) videoSource.src = newVideo;
            mainVideo.src = newVideo;
            mainVideo.load();
          } else {
            mainVideo.pause();
            mainVideo.removeAttribute('src');
            if (videoSource) videoSource.removeAttribute('src');
            mainVideo.style.display = 'none';
            if (placeholderBox) placeholderBox.style.display = 'block';
          }
        }
      });
    });
  });
});

// Funciones para el Modal de Video en Celular
function openVideoModal(videoSrc, title) {
  if (!videoSrc) return;
  const modal = document.getElementById('videoModal');
  const modalPlayer = document.getElementById('modalVideoPlayer');
  const modalSource = document.getElementById('modalVideoSource');
  const modalTitle = document.getElementById('modalVideoTitle');

  if (modal && modalPlayer) {
    if (modalSource) modalSource.src = videoSrc;
    modalPlayer.src = videoSrc;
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
    if (modalPlayer) {
      modalPlayer.pause();
      modalPlayer.currentTime = 0;
    }
  }
}

document.getElementById('closeModalBtn')?.addEventListener('click', closeVideoModal);