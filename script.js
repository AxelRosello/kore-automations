document.addEventListener('DOMContentLoaded', () => {
  // 1. LÓGICA DEL MENÚ DE 3 RAYITAS (HAMBURGUESA)
  const menuToggle = document.querySelector('.menu-toggle');
  const navMenu = document.querySelector('.nav-menu');

  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      menuToggle.classList.toggle('active');
    });
  }

  // Cierra el menú automáticamente al hacer clic en cualquier opción
  const navLinks = document.querySelectorAll('.nav-menu a');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (navMenu && navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
        if (menuToggle) menuToggle.classList.remove('active');
      }
    });
  });

  // 2. CAMBIO DE MÓDULOS PRINCIPALES (PESTAÑAS SUPERIORES 1, 2, 3, 4)
  const mainTabs = document.querySelectorAll('.main-tab-btn');
  const modulePanels = document.querySelectorAll('.module-content-panel');

  mainTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const targetModule = tab.getAttribute('data-module');

      mainTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      modulePanels.forEach(panel => {
        if (panel.id === targetModule) {
          panel.classList.add('active');
        } else {
          panel.classList.remove('active');
        }
      });
    });
  });

  // 3. CAMBIO DE SUBMÓDULOS Y VIDEOS EN PC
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

// 4. FUNCIONALIDAD DEL MODAL DE VIDEO EN MÓVIL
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