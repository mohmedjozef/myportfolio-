
// Global right-click prevention
document.addEventListener('contextmenu', (e) => {
  e.preventDefault();
}, false);

document.addEventListener('DOMContentLoaded', () => {
  const path = window.location.pathname;
  const isHome = path.endsWith('index.html') || path.endsWith('/') || path === '';
  const isWork = path.endsWith('work.html');

  // Restore scroll position
  if (isHome) {
    const saved = sessionStorage.getItem('hero_scroll');
    if (saved) {
      // Small delay to ensure content is rendered
      setTimeout(() => {
        window.scrollTo(0, parseInt(saved));
        sessionStorage.removeItem('hero_scroll');
      }, 50);
    }
    sessionStorage.setItem('sourcePage', window.location.href);
  } else if (isWork) {
    const saved = sessionStorage.getItem('mywork_scroll');
    if (saved) {
      setTimeout(() => {
        window.scrollTo(0, parseInt(saved));
        sessionStorage.removeItem('mywork_scroll');
      }, 50);
    }
    sessionStorage.setItem('sourcePage', window.location.href);
  }

  // Save scroll position when clicking any link
  document.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      if (isHome) {
        sessionStorage.setItem('hero_scroll', window.scrollY);
      } else if (isWork) {
        sessionStorage.setItem('mywork_scroll', window.scrollY);
      }
    });
  });

  // Scroll Animations
  const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -50px 0px' };
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
      }
    });
  }, observerOptions);

  document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));

  // Lightbox
  const lightbox = document.createElement('div');
  lightbox.id = 'lightbox';
  document.body.appendChild(lightbox);

  document.querySelectorAll('.lightbox-trigger').forEach(img => {
    img.addEventListener('click', () => {
      lightbox.innerHTML = '<img src="' + img.src + '">';
      lightbox.style.display = 'flex';
    });
  });

  lightbox.addEventListener('click', () => {
    lightbox.style.display = 'none';
  });

  // Custom Video Players
  document.querySelectorAll('.custom-video-player').forEach(container => {
    const video = container.querySelector('video');
    const playBtn = container.querySelector('.play-pause-btn');
    const muteBtn = container.querySelector('.mute-btn');
    const overlay = container.querySelector('.initial-play-overlay');

    const togglePlay = () => {
      if (video.paused) {
        video.play();
        if (overlay) overlay.style.opacity = '0';
        if (overlay) setTimeout(() => overlay.style.display = 'none', 300);
      } else {
        video.pause();
      }
    };

    if (overlay) overlay.addEventListener('click', togglePlay);
    if (video) video.addEventListener('click', togglePlay);
    if (playBtn) playBtn.addEventListener('click', (e) => { e.stopPropagation(); togglePlay(); });
    
    if (muteBtn) muteBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      video.muted = !video.muted;
      muteBtn.innerHTML = video.muted ? 
        '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 5L6 9H2v6h4l5 4V5z"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>' : 
        '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>';
    });
  });
});
