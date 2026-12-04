document.addEventListener('DOMContentLoaded', () => {
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      hamburger.classList.toggle('active');
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
      });
    });
  }

  const modulosDropdownBtn = document.getElementById('modulosDropdownBtn');
  const modulosDropdownContent = document.getElementById('modulosDropdownContent');

  if (modulosDropdownBtn && modulosDropdownContent) {
    modulosDropdownBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      modulosDropdownContent.classList.toggle('show');
    });

    document.addEventListener('click', (e) => {
      if (!modulosDropdownBtn.contains(e.target) && !modulosDropdownContent.contains(e.target)) {
        modulosDropdownContent.classList.remove('show');
      }
    });
  }

  const mainTabBtns = document.querySelectorAll('.main-tab-btn');
  const modulePanels = document.querySelectorAll('.module-content-panel');

  function activateModule(moduleId) {
    const normalizedId = moduleId.replace('modulo-', 'mod-');

    mainTabBtns.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.module === normalizedId);
    });

    modulePanels.forEach((panel) => {
      const isTarget = panel.id === normalizedId;
      panel.classList.toggle('active', isTarget);

      if (!isTarget) {
        const panelVideos = panel.querySelectorAll('video');
        panelVideos.forEach((v) => v.pause());
      }
    });

    if (modulosDropdownContent) {
      modulosDropdownContent.classList.remove('show');
    }
  }

  mainTabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activateModule(btn.dataset.module);
    });
  });

  const solutionLinks = document.querySelectorAll('.solution-link');
  solutionLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      const target = link.dataset.target;
      const solucionesSection = document.getElementById('soluciones');
      if (target && solucionesSection) {
        e.preventDefault();
        activateModule(target);
        solucionesSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  modulePanels.forEach((panel) => {
    const cards = panel.querySelectorAll('.submodule-card');
    if (!cards.length) return;

    const videoEl = panel.querySelector('.mainDesktopVideo');
    const sourceEl = panel.querySelector('.desktopVideoSource');
    const titleEl = panel.querySelector('.desktopVideoTitle');
    const descEl = panel.querySelector('.desktopVideoDesc');

    cards.forEach((card) => {
      card.addEventListener('click', (e) => {
        if (e.target.closest('.btn-play-mobile')) return;

        cards.forEach((c) => c.classList.remove('active'));
        card.classList.add('active');

        const videoSrc = card.dataset.video;
        const videoPoster = card.dataset.poster;
        const videoTitle = card.dataset.title;
        const videoDesc = card.dataset.desc;

        if (titleEl && videoTitle) titleEl.textContent = videoTitle;
        if (descEl && videoDesc) descEl.textContent = videoDesc;

        if (videoEl && videoPoster) {
          videoEl.poster = videoPoster;
        }

        if (videoEl && sourceEl && videoSrc) {
          sourceEl.src = videoSrc;
          videoEl.load();
        }
      });
    });
  });

  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const submitBtn = document.getElementById('submitContactBtn');
      const statusMsg = document.getElementById('formStatusMsg');
      const originalBtnText = submitBtn ? submitBtn.textContent : 'Solicitar Diagnóstico Técnico';

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Enviando solicitud...';
      }
      if (statusMsg) {
        statusMsg.style.display = 'none';
      }

      try {
        const formData = new FormData(contactForm);
        formData.delete('_template');
        formData.delete('_honey');

        const response = await fetch('https://formspree.io/f/xjyrbgdd', {
          method: 'POST',
          headers: {
            'Accept': 'application/json'
          },
          body: formData
        });

        if (response.ok) {
          contactForm.reset();
          if (statusMsg) {
            statusMsg.style.display = 'block';
            statusMsg.style.color = '#22c55e';
            statusMsg.textContent = '✅ Solicitud enviada correctamente. Nos pondremos en contacto contigo pronto.';
          }
        } else {
          throw new Error('Error en el envío');
        }
      } catch (error) {
        if (statusMsg) {
          statusMsg.style.display = 'block';
          statusMsg.style.color = '#ef4444';
          statusMsg.textContent = '⚠️ No se pudo enviar el mensaje. Intenta nuevamente en unos segundos.';
        }
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = originalBtnText;
        }
      }
    });
  }
});

function openVideoModal(videoSrc, title, posterSrc) {
  const modal = document.getElementById('videoModal');
  const modalVideo = document.getElementById('modalVideoPlayer');
  const modalSource = document.getElementById('modalVideoSource');
  const modalTitle = document.getElementById('modalVideoTitle');

  if (!modal || !modalVideo || !modalSource) return;

  if (modalTitle && title) modalTitle.textContent = title;
  if (posterSrc) modalVideo.poster = posterSrc;
  modalSource.src = videoSrc;
  modalVideo.load();
  modal.classList.add('active');
}

function closeVideoModal() {
  const modal = document.getElementById('videoModal');
  const modalVideo = document.getElementById('modalVideoPlayer');

  if (modalVideo) modalVideo.pause();
  if (modal) modal.classList.remove('active');
}

document.addEventListener('DOMContentLoaded', () => {
  const closeModalBtn = document.getElementById('closeModalBtn');
  const videoModal = document.getElementById('videoModal');

  if (closeModalBtn) {
    closeModalBtn.addEventListener('click', closeVideoModal);
  }

  if (videoModal) {
    videoModal.addEventListener('click', (e) => {
      if (e.target === videoModal) {
        closeVideoModal();
      }
    });
  }
});