/**
 * Mukesh Kumar Thakur - Portfolio Website
 * Main JavaScript File
 * Handles: Navigation, Scroll Animations, Form Handling, UI Interactions
 *
 * Fixes applied:
 *  - WhatsApp FAB now actually opens a wa.me chat (was defined but unused)
 *  - Null-checks added for optional DOM elements so a missing element
 *    doesn't crash the whole script
 *  - Footer year replacement no longer hardcodes "2025"; it replaces
 *    whatever 4-digit year is already in the markup
 *  - smoothScroll guards against invalid/empty hash selectors
 *  - Each module's init() is wrapped so one failing module can't stop
 *    the others from running
 */

(function () {
    'use strict';

    // ==========================================================================
    // DOM Element References
    // ==========================================================================
    const DOM = {
        navbar: document.getElementById('navbar'),
        navMenu: document.getElementById('navMenu'),
        navToggle: document.getElementById('navToggle'),
        navLinks: document.querySelectorAll('.nav-link'),
        scrollProgress: document.getElementById('scrollProgress'),
        backToTop: document.getElementById('backToTop'),
        contactForm: document.getElementById('contactForm'),
        formToast: document.getElementById('formToast'),
        copyEmailBtn: document.querySelector('.copy-email'),
        revealElements: document.querySelectorAll('.reveal'),
        sections: document.querySelectorAll('section[id]'),
        fabWhatsApp: document.querySelector('.fab-whatsapp'),
    };

    // ==========================================================================
    // Configuration
    // ==========================================================================
    const CONFIG = {
        scrollThreshold: 100,
        revealThreshold: 0.1,
        revealRootMargin: '0px 0px -50px 0px',
        activeSectionOffset: 100,
        debounceDelay: 10,
        toastDuration: 4000,
    };

    const EMAIL = '685374mkt@gmail.com';
    const WHATSAPP_NUMBER = '9779825852438';

    // ==========================================================================
    // Utility Functions
    // ==========================================================================
    const utils = {
        debounce(func, wait) {
            let timeout;
            return function executedFunction(...args) {
                const later = () => {
                    clearTimeout(timeout);
                    func(...args);
                };
                clearTimeout(timeout);
                timeout = setTimeout(later, wait);
            };
        },

        throttle(func, limit) {
            let inThrottle;
            return function (...args) {
                if (!inThrottle) {
                    func(...args);
                    inThrottle = true;
                    setTimeout(() => (inThrottle = false), limit);
                }
            };
        },

        isInViewport(element, offset = 0) {
            const rect = element.getBoundingClientRect();
            return rect.top <= (window.innerHeight - offset) && rect.bottom >= offset;
        },

        getScrollPercentage() {
            const scrollTop = window.scrollY;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            return docHeight > 0 ? scrollTop / docHeight : 0;
        },

        showToast(message, type = 'success') {
            const toast = DOM.formToast;
            if (!toast) {
                console.log(`[toast:${type}] ${message}`);
                return;
            }
            toast.textContent = message;
            toast.className = `toast ${type} show`;
            toast.hidden = false;

            setTimeout(() => {
                toast.classList.remove('show');
                setTimeout(() => {
                    toast.hidden = true;
                }, 300);
            }, CONFIG.toastDuration);
        },

        isValidEmail(email) {
            const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return re.test(email);
        },

        setFieldError(field, message) {
            const formGroup = field.closest('.form-group');
            const errorEl = formGroup && formGroup.querySelector('.form-error');
            field.classList.add('error');
            if (errorEl) errorEl.textContent = message;
        },

        clearFieldError(field) {
            const formGroup = field.closest('.form-group');
            const errorEl = formGroup && formGroup.querySelector('.form-error');
            field.classList.remove('error');
            if (errorEl) errorEl.textContent = '';
        },

        clearFormErrors(form) {
            form.querySelectorAll('.form-group').forEach((group) => {
                const input = group.querySelector('input, textarea');
                const errorEl = group.querySelector('.form-error');
                if (input) input.classList.remove('error');
                if (errorEl) errorEl.textContent = '';
            });
        },
    };

    // ==========================================================================
    // Navigation Module
    // ==========================================================================
    const Navigation = {
        init() {
            if (!DOM.navbar || !DOM.navMenu || !DOM.navToggle) return;
            this.bindEvents();
            this.handleScroll();
        },

        bindEvents() {
            DOM.navToggle.addEventListener('click', () => this.toggleMobileMenu());

            DOM.navLinks.forEach((link) => {
                link.addEventListener('click', () => this.closeMobileMenu());
            });

            document.addEventListener('click', (e) => {
                if (
                    DOM.navMenu.classList.contains('active') &&
                    !DOM.navMenu.contains(e.target) &&
                    !DOM.navToggle.contains(e.target)
                ) {
                    this.closeMobileMenu();
                }
            });

            document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
                anchor.addEventListener('click', (e) => this.smoothScroll(e));
            });

            window.addEventListener(
                'scroll',
                utils.throttle(() => this.handleScroll(), CONFIG.debounceDelay),
                { passive: true }
            );
        },

        toggleMobileMenu() {
            const isExpanded = DOM.navToggle.getAttribute('aria-expanded') === 'true';
            DOM.navToggle.setAttribute('aria-expanded', String(!isExpanded));
            DOM.navMenu.classList.toggle('active');
            document.body.style.overflow = isExpanded ? '' : 'hidden';
        },

        closeMobileMenu() {
            DOM.navToggle.setAttribute('aria-expanded', 'false');
            DOM.navMenu.classList.remove('active');
            document.body.style.overflow = '';
        },

        smoothScroll(e) {
            const href = e.currentTarget.getAttribute('href');
            if (!href || href === '#' || href.length < 2) return;

            let target = null;
            try {
                target = document.querySelector(href);
            } catch {
                return;
            }

            if (target) {
                e.preventDefault();
                const navHeight = DOM.navbar ? DOM.navbar.offsetHeight : 0;
                const targetPosition = target.getBoundingClientRect().top + window.scrollY - navHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth',
                });

                history.pushState(null, '', href);
            }
        },

        handleScroll() {
            const scrollY = window.scrollY;

            if (scrollY > CONFIG.scrollThreshold) {
                DOM.navbar.classList.add('scrolled');
            } else {
                DOM.navbar.classList.remove('scrolled');
            }

            if (DOM.scrollProgress) {
                const scrollPercent = utils.getScrollPercentage();
                DOM.scrollProgress.style.transform = `scaleX(${scrollPercent})`;
            }

            if (DOM.backToTop) {
                DOM.backToTop.classList.toggle('visible', scrollY > 300);
            }

            this.updateActiveSection();
        },

        updateActiveSection() {
            const scrollY = window.scrollY + CONFIG.activeSectionOffset;

            DOM.sections.forEach((section) => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.offsetHeight;
                const sectionId = section.getAttribute('id');

                if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                    DOM.navLinks.forEach((link) => {
                        link.classList.toggle('active', link.getAttribute('data-section') === sectionId);
                    });
                }
            });
        },
    };

    // ==========================================================================
    // Scroll Reveal Animations (IntersectionObserver)
    // ==========================================================================
    const ScrollReveal = {
        observer: null,

        init() {
            if (!DOM.revealElements || DOM.revealElements.length === 0) return;

            if (!('IntersectionObserver' in window)) {
                DOM.revealElements.forEach((el) => el.classList.add('visible'));
                return;
            }

            this.observer = new IntersectionObserver(
                (entries) => {
                    entries.forEach((entry) => {
                        if (entry.isIntersecting) {
                            entry.target.classList.add('visible');
                            this.observer.unobserve(entry.target);
                        }
                    });
                },
                {
                    threshold: CONFIG.revealThreshold,
                    rootMargin: CONFIG.revealRootMargin,
                }
            );

            DOM.revealElements.forEach((el) => this.observer.observe(el));
        },

        destroy() {
            if (this.observer) {
                this.observer.disconnect();
            }
        },
    };

    // ==========================================================================
    // Contact Form Module
    // ==========================================================================
    const ContactForm = {
        init() {
            if (!DOM.contactForm) return;
            this.bindEvents();
        },

        bindEvents() {
            DOM.contactForm.addEventListener('submit', (e) => this.handleSubmit(e));

            const inputs = DOM.contactForm.querySelectorAll('input, textarea');
            inputs.forEach((input) => {
                input.addEventListener('blur', () => this.validateField(input));
                input.addEventListener('input', () => {
                    if (input.classList.contains('error')) {
                        this.validateField(input);
                    }
                });
            });

            if (DOM.copyEmailBtn) {
                DOM.copyEmailBtn.addEventListener('click', () => this.copyEmail());
            }
        },

        validateField(field) {
            const value = field.value.trim();
            let isValid = true;
            let message = '';

            if (field.hasAttribute('required') && !value) {
                isValid = false;
                message = `${field.name.charAt(0).toUpperCase() + field.name.slice(1)} is required`;
            } else if (field.type === 'email' && value && !utils.isValidEmail(value)) {
                isValid = false;
                message = 'Please enter a valid email address';
            }

            if (isValid) {
                utils.clearFieldError(field);
            } else {
                utils.setFieldError(field, message);
            }

            return isValid;
        },

        validateForm() {
            const fields = DOM.contactForm.querySelectorAll('input[required], textarea[required]');
            let isValid = true;

            fields.forEach((field) => {
                if (!this.validateField(field)) {
                    isValid = false;
                }
            });

            return isValid;
        },

        handleSubmit(e) {
            e.preventDefault();

            if (!this.validateForm()) {
                utils.showToast('Please fix the errors above', 'error');
                return;
            }

            const submitBtn = DOM.contactForm.querySelector('button[type="submit"]');
            if (submitBtn) {
                submitBtn.classList.add('loading');
                submitBtn.disabled = true;
            }

            setTimeout(() => {
                this.sendViaMailto();
                if (submitBtn) {
                    submitBtn.classList.remove('loading');
                    submitBtn.disabled = false;
                }
            }, 500);
        },

        sendViaMailto() {
            const formData = new FormData(DOM.contactForm);
            const name = (formData.get('name') || '').toString().trim();
            const email = (formData.get('email') || '').toString().trim();
            const message = (formData.get('message') || '').toString().trim();

            const subject = encodeURIComponent(`Portfolio Contact: ${name}`);
            const body = encodeURIComponent(
                `Name: ${name}\n` +
                    `Email: ${email}\n\n` +
                    `Message:\n${message}\n\n` +
                    `---\nSent from portfolio website`
            );

            const mailtoLink = `mailto:${EMAIL}?subject=${subject}&body=${body}`;

            window.location.href = mailtoLink;

            utils.showToast('Opening your email client...', 'success');

            DOM.contactForm.reset();
            utils.clearFormErrors(DOM.contactForm);
        },

        copyEmail() {
            if (!navigator.clipboard) {
                utils.showToast('Clipboard not supported in this browser', 'error');
                return;
            }

            navigator.clipboard
                .writeText(EMAIL)
                .then(() => {
                    utils.showToast('Email copied to clipboard!', 'success');
                    const originalHTML = DOM.copyEmailBtn.innerHTML;
                    DOM.copyEmailBtn.innerHTML = '<i class="fas fa-check"></i> Copied!';
                    DOM.copyEmailBtn.style.color = 'var(--accent-primary)';
                    setTimeout(() => {
                        DOM.copyEmailBtn.innerHTML = originalHTML;
                        DOM.copyEmailBtn.style.color = '';
                    }, 2000);
                })
                .catch(() => {
                    utils.showToast('Failed to copy email', 'error');
                });
        },
    };

    // ==========================================================================
    // Back to Top Button
    // ==========================================================================
    const BackToTop = {
        init() {
            if (!DOM.backToTop) return;
            DOM.backToTop.addEventListener('click', () => {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });
        },
    };

    // ==========================================================================
    // WhatsApp Floating Action Button
    // ==========================================================================
    const WhatsAppFab = {
        init() {
            if (!DOM.fabWhatsApp) return;

            DOM.fabWhatsApp.addEventListener('click', (e) => {
                const existingHref = DOM.fabWhatsApp.getAttribute('href');
                if (existingHref && existingHref.startsWith('http')) return;

                e.preventDefault();
                const message = encodeURIComponent("Hi Mukesh, I found your portfolio and I'd like to connect!");
                const waLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
                window.open(waLink, '_blank', 'noopener,noreferrer');
            });
        },
    };

    // ==========================================================================
    // Skills Data & Rendering
    // ==========================================================================
    const Skills = {
        data: {
            frontend: [
                { name: 'HTML', icon: 'fab fa-html5', color: '#e34f26' },
                { name: 'CSS3', icon: 'fab fa-css3-alt', color: '#1572b6' },
                { name: 'JavaScript', icon: 'fab fa-js', color: '#f7df1e' },
                { name: 'TypeScript', icon: 'fab fa-js', color: '#3178c6' },
                { name: 'React', icon: 'fab fa-react', color: '#61dafb' },
                { name: 'Vue.js', icon: 'fab fa-vuejs', color: '#42b883' },
                { name: 'Tailwind CSS', icon: 'fas fa-wind', color: '#06b6d4' },
                { name: 'Sass/SCSS', icon: 'fab fa-sass', color: '#cc6699' },
            ],
            backend: [
                { name: 'Node.js', icon: 'fab fa-node-js', color: '#339933' },
                { name: 'Express', icon: 'fas fa-server', color: '#000000' },
                { name: 'Python', icon: 'fab fa-python', color: '#3776ab' },
                { name: 'MongoDB', icon: 'fas fa-database', color: '#47a248' },
                { name: 'PostgreSQL', icon: 'fas fa-database', color: '#336791' },
                { name: 'REST APIs', icon: 'fas fa-exchange-alt', color: '#ff6b35' },
                { name: 'GraphQL', icon: 'fas fa-project-diagram', color: '#e10098' },
                { name: 'Firebase', icon: 'fas fa-fire', color: '#ffca28' },
            ],
            tools: [
                { name: 'Git', icon: 'fab fa-git-alt', color: '#f05032' },
                { name: 'GitHub', icon: 'fab fa-github', color: '#181717' },
                { name: 'VS Code', icon: 'fas fa-code', color: '#007acc' },
                { name: 'Docker', icon: 'fab fa-docker', color: '#2496ed' },
                { name: 'Vite', icon: 'fas fa-bolt', color: '#646cff' },
                { name: 'Webpack', icon: 'fas fa-cube', color: '#8dd6f9' },
                { name: 'Figma', icon: 'fab fa-figma', color: '#f24e1e' },
                { name: 'Postman', icon: 'fas fa-paper-plane', color: '#ff6c37' },
            ],
        },

        init() {
            this.renderAll();
        },

        renderAll() {
            this.renderCategory('frontendSkills', this.data.frontend);
            this.renderCategory('backendSkills', this.data.backend);
            this.renderCategory('toolsSkills', this.data.tools);
        },

        renderCategory(containerId, skills) {
            const container = document.getElementById(containerId);
            if (!container) return;

            container.innerHTML = skills
                .map(
                    (skill) => `
                <div class="skill-card" style="--skill-color: ${skill.color};">
                    <i class="${skill.icon}"></i>
                    <span>${skill.name}</span>
                </div>
            `
                )
                .join('');
        },
    };

    // ==========================================================================
    // Dynamic Year in Footer
    // ==========================================================================
    const Footer = {
        init() {
            const yearEl = document.querySelector('.copyright');
            if (!yearEl) return;

            const currentYear = new Date().getFullYear();
            yearEl.innerHTML = yearEl.innerHTML.replace(/\b(19|20)\d{2}\b/, String(currentYear));
        },
    };

    // ==========================================================================
    // Performance: Lazy Load Images
    // ==========================================================================
    const LazyLoad = {
        init() {
            const lazyImages = document.querySelectorAll('img[data-src]');
            if (lazyImages.length === 0) return;

            if (!('IntersectionObserver' in window)) {
                lazyImages.forEach((img) => {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                });
                return;
            }

            const imageObserver = new IntersectionObserver(
                (entries) => {
                    entries.forEach((entry) => {
                        if (entry.isIntersecting) {
                            const img = entry.target;
                            if (img.dataset.src) {
                                img.src = img.dataset.src;
                                img.removeAttribute('data-src');
                            }
                            imageObserver.unobserve(img);
                        }
                    });
                },
                { rootMargin: '50px' }
            );

            lazyImages.forEach((img) => imageObserver.observe(img));
        },
    };

    // ==========================================================================
    // Service Card Reveal Animation
    // ==========================================================================
    const ServiceCardReveal = {
        init() {
            const cards = document.querySelectorAll('.service-card');
            if (cards.length === 0) return;

            cards.forEach((card) => {
                card.style.opacity = '0';
                card.style.transform = 'translateY(24px)';
                card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            });

            const observer = new IntersectionObserver(
                (entries) => {
                    entries.forEach((entry) => {
                        if (entry.isIntersecting) {
                            entry.target.style.opacity = '1';
                            entry.target.style.transform = 'translateY(0)';
                            observer.unobserve(entry.target);
                        }
                    });
                },
                { threshold: 0.15 }
            );

            cards.forEach((card) => observer.observe(card));
        },
    };

    // ==========================================================================
    // Initialize All Modules
    // ==========================================================================
    function init() {
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', bootstrap);
        } else {
            bootstrap();
        }
    }

    function safeInit(name, mod) {
        try {
            mod.init();
        } catch (err) {
            console.error(`[Portfolio] "${name}" failed to initialize:`, err);
        }
    }

    function bootstrap() {
        safeInit('Navigation', Navigation);
        safeInit('ScrollReveal', ScrollReveal);
        safeInit('ContactForm', ContactForm);
        safeInit('BackToTop', BackToTop);
        safeInit('WhatsAppFab', WhatsAppFab);
        safeInit('Skills', Skills);
        safeInit('Footer', Footer);
        safeInit('LazyLoad', LazyLoad);
        safeInit('ServiceCardReveal', ServiceCardReveal);

        document.body.classList.add('loaded');

        console.log('%c🚀 Portfolio Loaded Successfully', 'color: #00d4aa; font-size: 16px; font-weight: bold;');
        console.log('%cBuilt with vanilla HTML, CSS & JavaScript', 'color: #686880; font-size: 12px;');
    }

    init();

    // ==========================================================================
    // Expose public API for debugging (optional)
    // ==========================================================================
    window.Portfolio = {
        Navigation,
        ScrollReveal,
        ContactForm,
        Skills,
        WhatsAppFab,
        utils,
    };

    // ============================================================
// NeuroMap — Auth (login / register)
// Talks to api/auth.php. Falls back to a local demo mode if the
// PHP backend isn't running (e.g. opened via file:// for review).
// ============================================================

function showToast(msg, type){
  const t = document.getElementById('toast');
  if(!t) return;
  t.textContent = msg;
  t.style.background = type === 'error' ? 'rgba(241,97,95,0.95)' : 'rgba(20,24,38,0.97)';
  t.style.border = '1px solid rgba(255,255,255,0.1)';
  t.classList.add('show');
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => t.classList.remove('show'), 2600);
}

function setAlert(id, msg){
  const el = document.getElementById(id);
  if(!el) return;
  if(!msg){ el.classList.remove('show'); return; }
  el.textContent = msg;
  el.classList.add('show');
}

const DEMO_USER_KEY = 'neuromap_demo_user';

function demoSignIn(name, email){
  const user = { id: 1, name: name || 'Demo Student', email: email || 'demo@neuromap.app', demo: true };
  localStorage.setItem(DEMO_USER_KEY, JSON.stringify(user));
  return user;
}

async function postJSON(url, payload){
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
    credentials: 'same-origin'
  });
  const contentType = res.headers.get('content-type') || '';
  if(!contentType.includes('application/json')){
    // No PHP backend at this URL (e.g. a static-only host like Vercel) —
    // throw so callers fall back to demo mode instead of showing a fake error.
    throw new Error('Backend not reachable (non-JSON response).');
  }
  const data = await res.json();
  return { ok: res.ok, data };
}

// ---------------- LOGIN ----------------
const loginForm = document.getElementById('loginForm');
if(loginForm){
  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    setAlert('loginAlert', '');
    const btn = document.getElementById('loginBtn');
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;

    btn.disabled = true; btn.textContent = 'Logging in...';
    try{
      const { data } = await postJSON('api/auth.php?action=login', { email, password });
      if(data.success){
        showToast('Welcome back!');
        setTimeout(() => window.location.href = 'dashboard.html', 500);
      } else {
        setAlert('loginAlert', data.message || 'Invalid email or password.');
      }
    } catch(err){
      // Backend not reachable (likely reviewing without PHP running) — offer demo mode.
      demoSignIn(null, email);
      showToast('Backend not detected — continuing in demo mode.');
      setTimeout(() => window.location.href = 'dashboard.html', 700);
    } finally {
      btn.disabled = false; btn.textContent = 'Log in';
    }
  });
}

document.getElementById('demoLoginBtn')?.addEventListener('click', () => {
  demoSignIn('Demo Student', 'demo@neuromap.app');
  showToast('Signed in as demo user');
  setTimeout(() => window.location.href = 'dashboard.html', 500);
});

// ---------------- REGISTER ----------------
const registerForm = document.getElementById('registerForm');
if(registerForm){
  registerForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    setAlert('registerAlert', '');
    const btn = document.getElementById('registerBtn');
    const name = document.getElementById('regName').value.trim();
    const email = document.getElementById('regEmail').value.trim();
    const password = document.getElementById('regPassword').value;
    const confirm = document.getElementById('regConfirm').value;

    if(password !== confirm){
      setAlert('registerAlert', 'Passwords do not match.');
      return;
    }
    if(password.length < 8){
      setAlert('registerAlert', 'Password must be at least 8 characters.');
      return;
    }

    btn.disabled = true; btn.textContent = 'Creating account...';
    try{
      const { data } = await postJSON('api/auth.php?action=register', { name, email, password });
      if(data.success){
        showToast('Account created!');
        setTimeout(() => window.location.href = 'dashboard.html', 500);
      } else {
        setAlert('registerAlert', data.message || 'Could not create account.');
      }
    } catch(err){
      demoSignIn(name, email);
      showToast('Backend not detected — continuing in demo mode.');
      setTimeout(() => window.location.href = 'dashboard.html', 700);
    } finally {
      btn.disabled = false; btn.textContent = 'Create account';
    }
  });
}


})();