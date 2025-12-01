const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.querySelector(".nav-menu");
const navLinks = document.querySelectorAll(".nav-menu a");

navToggle?.addEventListener("click", () => {
  navMenu?.classList.toggle("is-open");
});

// Close menu when clicking outside on mobile
document.addEventListener("click", (event) => {
  if (!navMenu || !navToggle) return;
  const isClickInside =
    navMenu.contains(event.target) || navToggle.contains(event.target);
  if (!isClickInside) {
    navMenu.classList.remove("is-open");
  }
});

// Close menu when clicking a nav link
navLinks.forEach(link => {
  link.addEventListener("click", () => {
    navMenu?.classList.remove("is-open");
  });
});

// KPI Counter Animation - Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', () => {
  const animateCounter = (element, target, isMillions = false) => {
    const duration = 2000;
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      
      // Format based on target value
      let formatted;
      if (isMillions) {
        // For "500M vnđ" (Value of products sold)
        formatted = Math.floor(current) + 'M vnđ';
      } else if (target >= 10000) {
        // For "10,000+"
        formatted = Math.floor(current).toLocaleString('en-US') + '+';
      } else {
        // For "600+" and "10+"
        formatted = Math.floor(current) + '+';
      }
      element.textContent = formatted;
    }, 16);
  };

  // Intersection Observer for stats
  const observerOptions = {
    threshold: 0.3,
    rootMargin: '0px'
  };

  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.dataset.animated) {
        const statNumbers = entry.target.querySelectorAll('.stat-number');
        statNumbers.forEach(stat => {
          const target = parseInt(stat.getAttribute('data-target'));
          if (target && !isNaN(target)) {
            animateCounter(stat, target);
          }
        });
        entry.target.dataset.animated = 'true';
        statsObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // KPI Observer for About Me section
  const kpiObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.dataset.animated) {
        const kpiNumbers = entry.target.querySelectorAll('.kpi-number');
        kpiNumbers.forEach(kpi => {
          const target = parseInt(kpi.getAttribute('data-target'));
          const label = kpi.nextElementSibling?.textContent || '';
          const isMillions = label.includes('Value of Products Sold');
          
          if (target && !isNaN(target)) {
            animateCounter(kpi, target, isMillions);
          }
        });
        entry.target.dataset.animated = 'true';
        kpiObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe the stats section
  const aboutStats = document.querySelector('.about-stats');
  if (aboutStats) {
    statsObserver.observe(aboutStats);
  }

  // Observe the KPI block
  const aboutKpiBlock = document.querySelector('.about-kpi-block');
  if (aboutKpiBlock) {
    kpiObserver.observe(aboutKpiBlock);
  }

  // Typewriter Effect for About Me Name
  const typewriterElement = document.getElementById('typewriter-name');
  if (typewriterElement) {
    const text = typewriterElement.textContent;
    typewriterElement.textContent = '';
    
    const typewriterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.dataset.typed) {
          let charIndex = 0;
          
          const typeInterval = setInterval(() => {
            if (charIndex < text.length) {
              typewriterElement.textContent += text.charAt(charIndex);
              charIndex++;
            } else {
              clearInterval(typeInterval);
              // Remove cursor after typing is done
              setTimeout(() => {
                typewriterElement.classList.remove('typewriter');
              }, 1000);
            }
          }, 100);
          
          entry.target.dataset.typed = 'true';
          typewriterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    
    typewriterObserver.observe(typewriterElement);
  }

  // Typewriter Effect for Contact "GET IN TOUCH"
  const contactTypewriter = document.getElementById('contact-typewriter');
  if (contactTypewriter) {
    const text = contactTypewriter.textContent;
    contactTypewriter.textContent = '';
    
    const contactObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.dataset.typed) {
          let charIndex = 0;
          
          const typeInterval = setInterval(() => {
            if (charIndex < text.length) {
              contactTypewriter.textContent += text.charAt(charIndex);
              charIndex++;
            } else {
              clearInterval(typeInterval);
              // Remove cursor after typing is done
              setTimeout(() => {
                contactTypewriter.classList.remove('typewriter');
              }, 1000);
            }
          }, 80);
          
          entry.target.dataset.typed = 'true';
          contactObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    
    contactObserver.observe(contactTypewriter);
  }

  // Letter Drop Animation for Portfolio Title
  const portfolioTitle = document.getElementById('portfolio-title');
  if (portfolioTitle) {
    const text = portfolioTitle.textContent;
    portfolioTitle.textContent = '';
    portfolioTitle.classList.add('letter-animate');
    
    const portfolioObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.dataset.animated) {
          const letters = text.split('');
          letters.forEach((letter, index) => {
            const span = document.createElement('span');
            span.textContent = letter === ' ' ? '\u00A0' : letter;
            span.style.animationDelay = `${index * 0.05}s`;
            portfolioTitle.appendChild(span);
          });
          
          entry.target.dataset.animated = 'true';
          portfolioObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });
    
    portfolioObserver.observe(portfolioTitle);
  }

  // Experience Accordion
  const experienceItems = document.querySelectorAll('.experience-item');
  
  experienceItems.forEach(item => {
    const row = item.querySelector('.experience-row');
    
    row.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      
      // Close all items
      experienceItems.forEach(otherItem => {
        otherItem.classList.remove('active');
      });
      
      // Toggle current item
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });

  // Video Modal for About Me videos
  const videoFrames = document.querySelectorAll('.about-video-frame');
  const videoModal = document.querySelector('.video-modal');
  const videoModalVideo = videoModal?.querySelector('.video-modal__video');
  const videoModalClose = videoModal?.querySelector('.video-modal__close');

  const openVideoModal = (src) => {
    if (!videoModal || !videoModalVideo || !src) return;
    videoModalVideo.src = src;
    videoModal.classList.add('is-open');
    videoModal.setAttribute('aria-hidden', 'false');
  };

  const closeVideoModal = () => {
    if (!videoModal || !videoModalVideo) return;
    videoModal.classList.remove('is-open');
    videoModal.setAttribute('aria-hidden', 'true');
    videoModalVideo.pause();
    videoModalVideo.removeAttribute('src');
  };

  videoFrames.forEach(frame => {
    const video = frame.querySelector('video');
    if (!video) return;

    frame.style.cursor = 'pointer';
    frame.addEventListener('click', () => {
      const src = video.currentSrc || video.getAttribute('src');
      openVideoModal(src);
    });
  });

  videoModalClose?.addEventListener('click', closeVideoModal);

  videoModal?.addEventListener('click', (event) => {
    if (event.target === videoModal) {
      closeVideoModal();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeVideoModal();
    }
  });
});

