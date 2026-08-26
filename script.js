document.addEventListener('DOMContentLoaded', () => {
  // 1. MENÚ DESPLEGABLE DE MÓDULOS EN PC (botón de 3 rayitas / modulosDropdownBtn)
  const modulosBtn = document.getElementById('modulosDropdownBtn');
  const navMenu = document.getElementById('nav-menu') || document.querySelector('.nav-menu');

  if (modulosBtn && navMenu) {
    modulosBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      navMenu.classList.toggle('active');
    });

    // Cerrar el menú si se hace clic fuera de él
    document.addEventListener('click', (e) => {
      if (!navMenu.contains(e.target) && !modulosBtn.contains(e.target)) {
        navMenu.classList.remove('active');
      }
    });
  }

  // 2. MENÚ HAMBURGUESA PARA MÓVIL (si existe otro botón en móvil)
  const mobileToggle = document.querySelector('.menu-toggle') || document.querySelector('.nav-toggle');
  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      navMenu.classList.toggle('active');
    });
  }

  // 3. CAMBIO DE MÓDULOS DESDE EL MENÚ DESPLEGABLE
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
      }
    });
  }

  const navLinks = document.querySelectorAll('#nav-menu a, .nav-menu a');
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const targetMod = link.getAttribute('data-target');
      if (targetMod) {
        activarModulo(targetMod);
      }
      if (navMenu) {
        navMenu.classList.remove('active');
      }
    });
  });

  // 4. CAMBIO DE MÓDULOS DESDE LAS PESTAÑAS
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

// 6. MODAL DE VIDEO EN MÓVIL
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