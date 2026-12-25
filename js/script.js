/* ==========================================================================
   Personal Portfolio Website — Vanilla JavaScript Interactions
   No external frameworks or libraries required.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Personalization constant — update this email to match index.html
  const PORTFOLIO_EMAIL = 'punith1172008@gmail.com';

  // Core DOM references
  const htmlEl = document.documentElement;
  const header = document.getElementById('site-header');
  const menuToggle = document.getElementById('menu-toggle');
  const navLinksContainer = document.getElementById('nav-links');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const sections = Array.from(document.querySelectorAll('main section[id]'));
  const themeToggle = document.getElementById('theme-toggle');
  const typedTextEl = document.getElementById('typed-text');
  const backToTopBtn = document.getElementById('back-to-top');
  const scrollTopButtons = document.querySelectorAll('[data-scroll-top]');
  const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));
  const projectCards = Array.from(document.querySelectorAll('.project-card'));
  const emptyFilterMsg = document.getElementById('empty-filter-msg');
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');
  const currentYearEl = document.getElementById('current-year');

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ----------------------------------------------------------------------
     1. Footer Year
     ---------------------------------------------------------------------- */
  if (currentYearEl) {
    currentYearEl.textContent = String(new Date().getFullYear());
  }

  /* ----------------------------------------------------------------------
     2. Dark / Light Theme Toggle (persisted in localStorage)
     ---------------------------------------------------------------------- */
  const applyTheme = (theme) => {
    const validTheme = theme === 'light' ? 'light' : 'dark';
    htmlEl.setAttribute('data-theme', validTheme);

    if (themeToggle) {
      const nextThemeLabel = validTheme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme';
      themeToggle.setAttribute('aria-label', nextThemeLabel);
    }

    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) {
      themeMeta.setAttribute('content', validTheme === 'dark' ? '#050811' : '#f5f8fc');
    }
  };

  applyTheme(htmlEl.getAttribute('data-theme') || 'dark');

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const current = htmlEl.getAttribute('data-theme') || 'dark';
      const next = current === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      try {
        localStorage.setItem('portfolio-theme', next);
      } catch {
        // Ignore storage errors (e.g. private browsing restrictions)
      }
    });
  }

  /* ----------------------------------------------------------------------
     3. Mobile Navigation Menu
     ---------------------------------------------------------------------- */
  const setMenuOpen = (isOpen) => {
    if (!menuToggle || !navLinksContainer) return;
    navLinksContainer.classList.toggle('open', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
  };

  if (menuToggle && navLinksContainer) {
    menuToggle.addEventListener('click', () => {
      const isOpen = navLinksContainer.classList.contains('open');
      setMenuOpen(!isOpen);
    });

    // Close menu when clicking a navigation link
    navLinks.forEach((link) => {
      link.addEventListener('click', () => setMenuOpen(false));
    });

    // Close menu when pressing Escape
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && navLinksContainer.classList.contains('open')) {
        setMenuOpen(false);
        menuToggle.focus();
      }
    });

    // Close menu when clicking outside the header
    document.addEventListener('click', (event) => {
      if (
        navLinksContainer.classList.contains('open') &&
        header &&
        !header.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    });
  }

  /* ----------------------------------------------------------------------
     4. Smooth Scrolling for Anchor Links & Back-to-Top Buttons
     ---------------------------------------------------------------------- */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (event) => {
      const targetId = anchor.getAttribute('href');
      if (!targetId || targetId === '#') return;

      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;

      event.preventDefault();
      targetEl.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
      history.replaceState(null, '', targetId);
    });
  });

  scrollTopButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    });
  });

  /* ----------------------------------------------------------------------
     5. Header Scroll State, Active Nav Highlighting & Back-to-Top Visibility
     ---------------------------------------------------------------------- */
  const updateScrollUI = () => {
    const scrollY = window.scrollY;

    if (header) {
      header.classList.toggle('scrolled', scrollY > 18);
    }

    if (backToTopBtn) {
      backToTopBtn.classList.toggle('visible', scrollY > 420);
    }

    // Highlight active section based on scroll position
    const offset = scrollY + (header ? header.offsetHeight : 72) + 80;
    let activeId = sections[0] ? sections[0].id : 'home';

    for (const section of sections) {
      if (section.offsetTop <= offset) {
        activeId = section.id;
      }
    }

    // If user is at the very bottom of the page, highlight Contact
    if (window.innerHeight + scrollY >= document.documentElement.scrollHeight - 20 && sections.length) {
      activeId = sections[sections.length - 1].id;
    }

    navLinks.forEach((link) => {
      const matches = link.getAttribute('href') === `#${activeId}`;
      link.classList.toggle('active', matches);
      if (matches) {
        link.setAttribute('aria-current', 'true');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  };

  window.addEventListener('scroll', updateScrollUI, { passive: true });
  window.addEventListener('resize', updateScrollUI, { passive: true });
  updateScrollUI();

  /* ----------------------------------------------------------------------
     6. Typing Animation for Hero Subtitle
     ---------------------------------------------------------------------- */
  if (typedTextEl && !prefersReducedMotion) {
    const roles = [
      'AI & ML Enthusiast',
      'Aspiring Machine Learning Engineer',
      'Python & Web Developer',
      'Problem Solver',
    ];

    let roleIndex = 0;
    let charIndex = roles[0].length;
    let isDeleting = true;

    const tick = () => {
      const currentRole = roles[roleIndex];

      if (isDeleting) {
        charIndex -= 1;
        typedTextEl.textContent = currentRole.slice(0, charIndex);
      } else {
        charIndex += 1;
        typedTextEl.textContent = currentRole.slice(0, charIndex);
      }

      let delay = isDeleting ? 42 : 78;

      if (!isDeleting && charIndex === currentRole.length) {
        delay = 1900;
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        delay = 360;
      }

      window.setTimeout(tick, delay);
    };

    window.setTimeout(tick, 1800);
  }

  /* ----------------------------------------------------------------------
     7. Scroll Reveal Animations (IntersectionObserver)
     ---------------------------------------------------------------------- */
  const revealElements = Array.from(document.querySelectorAll('.reveal'));

  if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.14,
        rootMargin: '0px 0px -30px 0px',
      }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add('in-view'));
  }

  /* ----------------------------------------------------------------------
     8. Project Filtering by Category
     ---------------------------------------------------------------------- */
  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const filter = button.dataset.filter || 'all';

      filterButtons.forEach((btn) => {
        const isActive = btn === button;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-pressed', String(isActive));
      });

      let visibleCount = 0;

      projectCards.forEach((card) => {
        const categories = (card.dataset.category || '').split(/\s+/);
        const show = filter === 'all' || categories.includes(filter);
        card.classList.toggle('is-hidden', !show);

        if (show) {
          visibleCount += 1;
          // Ensure filtered-in cards remain visible even if not yet observed
          card.classList.add('in-view');
        }
      });

      if (emptyFilterMsg) {
        emptyFilterMsg.hidden = visibleCount > 0;
      }
    });
  });

  /* ----------------------------------------------------------------------
     9. Contact Form Validation (Honest: No Fake Submission Message)
     ---------------------------------------------------------------------- */
  if (contactForm && formStatus) {
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const subjectInput = document.getElementById('subject');
    const messageInput = document.getElementById('message');

    const validators = {
      name: (val) => {
        if (!val.trim()) return 'Please enter your full name.';
        if (val.trim().length < 2) return 'Name must be at least 2 characters.';
        return '';
      },
      email: (val) => {
        const trimmed = val.trim();
        if (!trimmed) return 'Please enter your email address.';
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
        if (!emailRegex.test(trimmed)) return 'Please enter a valid email address.';
        return '';
      },
      subject: (val) => {
        if (!val.trim()) return 'Please enter a subject.';
        if (val.trim().length < 3) return 'Subject must be at least 3 characters.';
        return '';
      },
      message: (val) => {
        if (!val.trim()) return 'Please write a message.';
        if (val.trim().length < 10) return 'Message should be at least 10 characters long.';
        return '';
      },
    };

    const validateField = (input, key) => {
      if (!input) return true;
      const errorEl = document.getElementById(`${key}-error`);
      const errorMsg = validators[key](input.value);

      input.setAttribute('aria-invalid', errorMsg ? 'true' : 'false');
      if (errorEl) {
        errorEl.textContent = errorMsg;
      }
      return !errorMsg;
    };

    // Real-time validation once user leaves or edits a field
    const fieldMap = [
      [nameInput, 'name'],
      [emailInput, 'email'],
      [subjectInput, 'subject'],
      [messageInput, 'message'],
    ];

    fieldMap.forEach(([input, key]) => {
      if (!input) return;
      input.addEventListener('blur', () => validateField(input, key));
      input.addEventListener('input', () => {
        if (input.getAttribute('aria-invalid') === 'true') {
          validateField(input, key);
        }
      });
    });

    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();

      const results = fieldMap.map(([input, key]) => validateField(input, key));
      const allValid = results.every(Boolean);

      if (!allValid) {
        formStatus.hidden = false;
        formStatus.classList.add('is-error');
        formStatus.textContent = 'Please fix the highlighted fields above before continuing.';

        const firstInvalid = fieldMap.find(([input]) => input && input.getAttribute('aria-invalid') === 'true');
        if (firstInvalid && firstInvalid[0]) {
          firstInvalid[0].focus();
        }
        return;
      }

      // Build a safe mailto link so visitors can genuinely send their message
      const senderName = nameInput.value.trim();
      const senderEmail = emailInput.value.trim();
      const subjectText = subjectInput.value.trim();
      const messageText = messageInput.value.trim();

      const mailtoSubject = encodeURIComponent(subjectText);
      const mailtoBody = encodeURIComponent(
        `Hi,\n\n${messageText}\n\nBest regards,\n${senderName}\n(${senderEmail})`
      );
      const mailtoUrl = `mailto:${PORTFOLIO_EMAIL}?subject=${mailtoSubject}&body=${mailtoBody}`;

      // Clear previous status safely without injecting untrusted HTML
      formStatus.innerHTML = '';
      formStatus.classList.remove('is-error');
      formStatus.hidden = false;

      const notice = document.createElement('p');
      notice.textContent =
        'All fields look valid! This form is not yet connected to a live backend or email service, so your message has not been sent automatically.';

      const actions = document.createElement('div');
      actions.className = 'form-status-actions';

      const mailLink = document.createElement('a');
      mailLink.href = mailtoUrl;
      mailLink.className = 'btn btn-primary btn-sm';
      mailLink.textContent = 'Open in Email App';

      const resetBtn = document.createElement('button');
      resetBtn.type = 'button';
      resetBtn.className = 'btn btn-ghost btn-sm';
      resetBtn.textContent = 'Clear Form';
      resetBtn.addEventListener('click', () => {
        contactForm.reset();
        fieldMap.forEach(([input, key]) => {
          if (input) input.setAttribute('aria-invalid', 'false');
          const err = document.getElementById(`${key}-error`);
          if (err) err.textContent = '';
        });
        formStatus.hidden = true;
      });

      actions.appendChild(mailLink);
      actions.appendChild(resetBtn);
      formStatus.appendChild(notice);
      formStatus.appendChild(actions);
    });
  }
});
