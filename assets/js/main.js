/**
 * Janardhana Chari Sunkara - Portfolio Main JavaScript
 * Clean, lightweight vanilla JS for interactive UI features
 */

document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  initActiveNavSpy();
  initScrollReveal();
  initProjectFilter();
  initCertificateFilter();
  initCertificateModal();
  initContactForm();
  initCopyEmail();
  initBackToTop();
  updateCurrentYear();
});

/**
 * 1. Mobile Menu Functionality
 */
function initMobileMenu() {
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const menuIconOpen = document.getElementById('menu-icon-open');
  const menuIconClose = document.getElementById('menu-icon-close');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  if (!menuBtn || !mobileMenu) return;

  function toggleMenu(isOpen) {
    if (isOpen) {
      mobileMenu.classList.remove('hidden');
      menuIconOpen.classList.add('hidden');
      menuIconClose.classList.remove('hidden');
      document.body.classList.add('overflow-hidden');
    } else {
      mobileMenu.classList.add('hidden');
      menuIconOpen.classList.remove('hidden');
      menuIconClose.classList.add('hidden');
      document.body.classList.remove('overflow-hidden');
    }
  }

  menuBtn.addEventListener('click', () => {
    const isHidden = mobileMenu.classList.contains('hidden');
    toggleMenu(isHidden);
  });

  // Close when clicking any nav link
  mobileNavLinks.forEach(link => {
    link.addEventListener('click', () => {
      toggleMenu(false);
    });
  });

  // Close with Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !mobileMenu.classList.contains('hidden')) {
      toggleMenu(false);
    }
  });
}

/**
 * 2. Active Navigation Spy on Scroll
 */
function initActiveNavSpy() {
  const sections = document.querySelectorAll('section[id]');
  const desktopLinks = document.querySelectorAll('.nav-link');

  if (sections.length === 0 || desktopLinks.length === 0) return;

  const observerOptions = {
    root: null,
    rootMargin: '-20% 0px -70% 0px',
    threshold: 0
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        desktopLinks.forEach(link => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach(section => observer.observe(section));
}

/**
 * 3. Scroll Reveal Animation
 */
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');
  if (reveals.length === 0) return;

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px'
  });

  reveals.forEach(el => revealObserver.observe(el));
}

/**
 * 4. Project Category Filtering
 */
function initProjectFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  if (filterBtns.length === 0 || projectCards.length === 0) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Update active button state
      filterBtns.forEach(b => {
        b.classList.remove('bg-cyan-500/20', 'text-cyan-400', 'border-cyan-500/40');
        b.classList.add('bg-slate-800/60', 'text-slate-400', 'border-slate-700/60');
      });

      btn.classList.remove('bg-slate-800/60', 'text-slate-400', 'border-slate-700/60');
      btn.classList.add('bg-cyan-500/20', 'text-cyan-400', 'border-cyan-500/40');

      const filterValue = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const categories = card.getAttribute('data-category')?.split(' ') || [];
        
        if (filterValue === 'all' || categories.includes(filterValue)) {
          card.classList.remove('hidden');
          // Simple fade-in
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 10);
        } else {
          card.classList.add('hidden');
          card.style.opacity = '0';
          card.style.transform = 'translateY(15px)';
        }
      });
    });
  });
}

/**
 * 4b. Certificate Category Filtering
 */
function initCertificateFilter() {
  const certFilterBtns = document.querySelectorAll('.cert-filter-btn');
  const certCards = document.querySelectorAll('.cert-card');

  if (certFilterBtns.length === 0 || certCards.length === 0) return;

  certFilterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      certFilterBtns.forEach(b => {
        b.classList.remove('bg-cyan-500/20', 'text-cyan-400', 'border-cyan-500/40');
        b.classList.add('bg-slate-800/60', 'text-slate-400', 'border-slate-700/60');
      });

      btn.classList.remove('bg-slate-800/60', 'text-slate-400', 'border-slate-700/60');
      btn.classList.add('bg-cyan-500/20', 'text-cyan-400', 'border-cyan-500/40');

      const filterValue = btn.getAttribute('data-filter');

      certCards.forEach(card => {
        const categories = card.getAttribute('data-category')?.split(' ') || [];
        
        if (filterValue === 'all' || categories.includes(filterValue)) {
          card.classList.remove('hidden');
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 10);
        } else {
          card.classList.add('hidden');
          card.style.opacity = '0';
          card.style.transform = 'translateY(15px)';
        }
      });
    });
  });
}

/**
 * 4c. Certificate Image Lightbox Modal
 */
function initCertificateModal() {
  const modal = document.getElementById('cert-modal');
  const modalImg = document.getElementById('cert-modal-img');
  const modalTitle = document.getElementById('cert-modal-title');
  const modalIssuer = document.getElementById('cert-modal-issuer');
  const modalDesc = document.getElementById('cert-modal-desc');
  const modalLink = document.getElementById('cert-modal-link');
  const modalVerify = document.getElementById('cert-modal-verify');
  const closeBtn = document.getElementById('cert-modal-close');
  const closeBtn2 = document.getElementById('cert-modal-close-btn');

  if (!modal || !modalImg) return;

  function openModal(imgSrc, title, issuer, desc, verifyUrl) {
    modalImg.src = imgSrc;
    modalTitle.textContent = title || 'Certificate Preview';
    modalIssuer.textContent = issuer || 'NxtWave CCBP 4.0 Intensive';
    modalDesc.textContent = desc || '';
    if (modalLink) modalLink.href = imgSrc;
    if (modalVerify) {
      if (verifyUrl) {
        modalVerify.href = verifyUrl;
        modalVerify.classList.remove('hidden');
      } else {
        modalVerify.classList.add('hidden');
      }
    }
    modal.classList.remove('hidden');
    document.body.classList.add('overflow-hidden');
  }

  function closeModal() {
    modal.classList.add('hidden');
    document.body.classList.remove('overflow-hidden');
  }

  // Attach to all preview triggers (image cards and buttons)
  document.querySelectorAll('.cert-preview-trigger, .view-cert-btn').forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      const imgSrc = trigger.getAttribute('data-img');
      const title = trigger.getAttribute('data-title');
      const issuer = trigger.getAttribute('data-issuer');
      const desc = trigger.getAttribute('data-desc');
      const verifyUrl = trigger.getAttribute('data-verify');
      if (imgSrc) {
        openModal(imgSrc, title, issuer, desc, verifyUrl);
      }
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (closeBtn2) closeBtn2.addEventListener('click', closeModal);

  // Close when clicking outside the dialog content
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });

  // Close with Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
      closeModal();
    }
  });
}

/**
 * 5. Copy Email to Clipboard with Toast Notification
 */
function initCopyEmail() {
  const copyButtons = document.querySelectorAll('.copy-email-btn');
  const emailToCopy = "sunkarajanardhanachari06@gmail.com";

  copyButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      navigator.clipboard.writeText(emailToCopy).then(() => {
        showToast("Email address copied to clipboard!");
      }).catch(() => {
        // Fallback prompt
        showToast("Email: " + emailToCopy);
      });
    });
  });
}

/**
 * 6. Contact Form Submission Handling
 */
function initContactForm() {
  const form = document.getElementById('contact-form');
  const submitBtn = document.getElementById('contact-submit-btn');
  const btnText = document.getElementById('btn-text');
  const btnSpinner = document.getElementById('btn-spinner');

  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('contact-name').value.trim();
    const email = document.getElementById('contact-email').value.trim();
    const subject = document.getElementById('contact-subject')?.value.trim() || "Portfolio Contact Form";
    const message = document.getElementById('contact-message').value.trim();

    if (!name || !email || !message) {
      showToast("Please fill in all required fields.", "error");
      return;
    }

    // Set UI to loading state
    if (submitBtn) submitBtn.disabled = true;
    if (btnText) btnText.textContent = "Sending Message...";
    if (btnSpinner) btnSpinner.classList.remove('hidden');

    // Simulate network submission & fallback
    setTimeout(() => {
      if (submitBtn) submitBtn.disabled = false;
      if (btnText) btnText.textContent = "Message Sent!";
      if (btnSpinner) btnSpinner.classList.add('hidden');

      showToast("Thank you, " + name + "! Your message has been sent successfully.", "success");
      form.reset();

      // Reset button text after 3 seconds
      setTimeout(() => {
        if (btnText) btnText.textContent = "Send Message";
      }, 3000);
    }, 1000);
  });
}

/**
 * 7. Toast Notification Utility
 */
function showToast(message, type = "info") {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.className = 'fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-3.5 rounded-xl shadow-2xl transition-all duration-300 transform translate-y-12 opacity-0 text-sm font-medium border';
    document.body.appendChild(toast);
  }

  // Type styling
  if (type === "success") {
    toast.className = 'fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-3.5 rounded-xl shadow-2xl transition-all duration-300 bg-slate-900/95 border-emerald-500/50 text-emerald-300 backdrop-blur-md';
    toast.innerHTML = `
      <svg class="w-5 h-5 text-emerald-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
      </svg>
      <span>${message}</span>
    `;
  } else if (type === "error") {
    toast.className = 'fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-3.5 rounded-xl shadow-2xl transition-all duration-300 bg-slate-900/95 border-rose-500/50 text-rose-300 backdrop-blur-md';
    toast.innerHTML = `
      <svg class="w-5 h-5 text-rose-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
      </svg>
      <span>${message}</span>
    `;
  } else {
    toast.className = 'fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-3.5 rounded-xl shadow-2xl transition-all duration-300 bg-slate-900/95 border-cyan-500/50 text-cyan-300 backdrop-blur-md';
    toast.innerHTML = `
      <svg class="w-5 h-5 text-cyan-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
      </svg>
      <span>${message}</span>
    `;
  }

  // Animate in
  requestAnimationFrame(() => {
    toast.classList.remove('translate-y-12', 'opacity-0');
    toast.classList.add('translate-y-0', 'opacity-100');
  });

  // Automatically dismiss
  clearTimeout(window.toastTimeout);
  window.toastTimeout = setTimeout(() => {
    toast.classList.remove('translate-y-0', 'opacity-100');
    toast.classList.add('translate-y-12', 'opacity-0');
  }, 4000);
}

/**
 * 8. Back to Top Button
 */
function initBackToTop() {
  const backToTopBtn = document.getElementById('back-to-top');
  if (!backToTopBtn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      backToTopBtn.classList.remove('opacity-0', 'pointer-events-none', 'translate-y-4');
      backToTopBtn.classList.add('opacity-100', 'pointer-events-auto', 'translate-y-0');
    } else {
      backToTopBtn.classList.add('opacity-0', 'pointer-events-none', 'translate-y-4');
      backToTopBtn.classList.remove('opacity-100', 'pointer-events-auto', 'translate-y-0');
    }
  });

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

/**
 * 9. Dynamic Year Update
 */
function updateCurrentYear() {
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
}
