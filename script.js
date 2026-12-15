/**
 * Mukesh Kumar Thakur – Portfolio
 * Handles: navigation, scroll effects, section rendering, reveal, contact form.
 */
(function () {
  'use strict';

  const EMAIL = '685374mkt@gmail.com';
  // How long the intro screen stays before the Home page opens (in seconds).
  const LOADER_SECONDS = 10;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  /* ---------------- Content (edit here) ---------------- */
  const education = [
    { year: '2025', icon: 'fa-university', degree: 'BSc (Hons) Computer Science', school: 'University of Sunderland',
      desc: 'Computer science program covering algorithms, data structures, software engineering, databases, web technologies and AI.',
      tags: ['Algorithms', 'Data Structures', 'Software Engineering', 'Web Development', 'Databases', 'AI/ML Basics'] },
    { year: '2024', icon: 'fa-school', degree: 'Higher Secondary Education (+2 Science)', school: 'DAV Public Secondary School, Roopnagar',
      desc: 'Focused on Physics, Chemistry, Mathematics and Computer Science. Built strong analytical and problem-solving foundations.',
      tags: ['Mathematics', 'Physics', 'Chemistry', 'Computer Science', 'English', 'Biology'] },
    { year: '2021', icon: 'fa-award', degree: 'Secondary Education (SEE)', school: 'Shree Jagarup Ram Pukar Sah Secondary School, Parsuram Talau',
      desc: 'Completed secondary education with distinction. Active in science fairs and coding competitions.',
      tags: ['Science', 'Mathematics', 'English', 'Nepali', 'Social Studies', 'Computer Science', 'Additional Mathematics'] },
  ];

  const skills = [
    ['fab fa-html5', 'HTML', 'Web structure & markup', '#e34f26'],
    ['fab fa-css3-alt', 'CSS', 'Web design & styling', '#2965f1'],
    ['fab fa-js', 'JavaScript', 'Interactive web development', '#f0db4f'],
    ['fas fa-code', 'C#', 'Application development', '#9b4f96'],
    ['fab fa-php', 'PHP', 'Server-side development', '#8993be'],
    ['fab fa-bootstrap', 'Bootstrap', 'Responsive UI development', '#7952b3'],
    ['fas fa-laptop-code', 'Visual Studio Code', 'Code editor & development', '#007acc'],
    ['fas fa-lightbulb', 'Problem Solving', 'Logical thinking & solutions', '#f5a623'],
    ['fab fa-github', 'GitHub', 'Version control & collaboration', '#e6e6e6'],
    ['fas fa-window-maximize', 'Visual Studio 2026', 'Integrated development environment', '#a46ee0'],
  ];
  // Level for each skill above, same order. Use 'Advanced' or 'Intermediate'.
  const levelOf = ['Advanced', 'Advanced', 'Intermediate', 'Intermediate', 'Intermediate', 'Intermediate', 'Advanced', 'Intermediate', 'Intermediate', 'Intermediate'];

  // Banner art per section: [main icon, [[chip icon, chip label] x4]]
  const art = {
    about: ['fa-user', [['fa-code', 'Code'], ['fa-heart', 'Passion'], ['fa-map-marker-alt', 'Nepal'], ['fa-bolt', 'Fast']]],
    education: ['fa-graduation-cap', [['fa-book', 'Learn'], ['fa-flask', 'Science'], ['fa-award', 'Awards'], ['fa-laptop-code', 'CS']]],
    skills: ['fa-terminal', [['fa-code', 'Code'], ['fa-cloud', 'Cloud'], ['fa-database', 'Database'], ['fa-screwdriver-wrench', 'Tools']]],
    projects: ['fa-rocket', [['fa-globe', 'Live'], ['fa-code-branch', 'Git'], ['fa-layer-group', 'Apps'], ['fa-star', 'Quality']]],
    services: ['fa-briefcase', [['fa-server', 'Hosting'], ['fa-palette', 'Design'], ['fa-film', 'Video'], ['fa-code', 'Dev']]],
    contact: ['fa-paper-plane', [['fa-envelope', 'Email'], ['fa-phone', 'Call'], ['fa-location-dot', 'Kathmandu'], ['fa-comments', 'Chat']]],
  };

  const projects = [
    ['Knowledge Graph Platform', 'A knowledge graph platform with an API, database layer and interactive dashboard / graph visualization.',
      'https://knowledge-graph-platform.vercel.app/index.html', 'https://github.com/kingmukesh10000-cloud/knowledge-graph-platform'],
    ['Life Care Medical Laboratory', 'A web app for managing medical laboratory operations, including patient records, test results and inventory.',
      'https://life-care-lab-app.vercel.app', 'https://github.com/kingmukesh10000-cloud/life-care-medical-laboratory'],
    ['Sayapatri Blooms Flowers', 'A flower shop website with an online ordering system, showcasing products and services.',
      'https://sayapatri-blooms-flowers.vercel.app', 'https://github.com/kingmukesh10000-cloud/sayapatri-blooms-flowers'],
    ['Krishna Dudh Dairy', 'A dairy management system for tracking milk production, sales and inventory.',
      'https://krishna-dudh-dairy.vercel.app', 'https://github.com/kingmukesh10000-cloud/krishna-dudh-dairy'],
  ];

  const services = [
    ['💻', 'Web Hosting', 'Making your website accessible on the internet, reliably and securely.', '#f0a860'],
    ['🛠️', 'Tools Selling', 'Mobile devices, accessories, and related digital tools and software.', '#7fd99a'],
    ['🎬', 'Video Editing', 'Turning raw footage into engaging, polished visual stories.', '#ff8a6b'],
    ['🌐', 'Domain Registration', 'Securing a unique, human-readable web address for your presence online.', '#ff6f91'],
    ['🧑‍💻', 'Web Development', 'Building and maintaining websites and web apps that run in the browser.', '#e8c766'],
    ['🎨', 'Web Design', 'Arranging visual elements, content and functionality for great websites.', '#b6e05a'],
  ];

  /* ---------------- Render sections ---------------- */
  function render() {
    const tags = (list) => `<div class="tags">${list.map((t) => `<span class="tag">${t}</span>`).join('')}</div>`;

    $('#timeline').innerHTML = education.map((e) => `
      <article class="timeline-item reveal"><div class="timeline-card">
        <span class="timeline-year">${e.year}</span>
        <h3 class="timeline-degree">${e.degree}</h3>
        <p class="timeline-school"><i class="fas ${e.icon}"></i> ${e.school}</p>
        <p class="timeline-desc">${e.desc}</p>${tags(e.tags)}
      </div></article>`).join('');

    $('#skillsGrid').innerHTML = skills.map(([icon, name, sub, color], i) => `
      <div class="skill-card reveal" style="--brand:${color}">
        <div class="skill-icon"><i class="${icon}"></i></div>
        <h3>${name}</h3><p>${sub}</p>
        <span class="level ${levelOf[i].toLowerCase()}"><i></i>${levelOf[i]}</span>
      </div>`).join('');

    $('#projectsGrid').innerHTML = projects.map(([title, desc, live, repo]) => `
      <div class="project-card reveal">
        <div class="project-top"><span class="project-status"><span class="available-dot"></span>Live</span><span class="project-year">2026</span></div>
        <h3 class="project-title">${title}</h3>
        <p class="project-desc">${desc}</p>
        ${tags(['HTML', 'CSS', 'JS'])}
        <div class="project-links">
          <a href="${live}" class="btn-live" target="_blank" rel="noopener noreferrer"><i class="fas fa-globe"></i> Live site</a>
          <a href="${repo}" class="btn-github" target="_blank" rel="noopener noreferrer" aria-label="View ${title} source on GitHub"><i class="fab fa-github"></i></a>
        </div>
      </div>`).join('');

    $('#servicesGrid').innerHTML = services.map(([icon, title, desc, color], i) => `
      <div class="service-card reveal" style="--c:${color}">
        <span class="service-num">0${i + 1}</span>
        <div class="icon-box">${icon}</div><h3>${title}</h3><p>${desc}</p>
        <a href="#contact" class="learn">Get started <i class="fas fa-arrow-right"></i></a>
      </div>`).join('');
  }

  /* ---------------- Intro loader ---------------- */
  function initLoader() {
    const ld = $('#loader');
    if (!ld) return;
    const bar = $('.ld-bar span', ld), pct = $('.ld-pct', ld), msg = $('.ld-msg', ld);
    const msgs = ['Loading assets…', 'Building layouts…', 'Polishing pixels…', 'Almost ready…'];
    const dur = LOADER_SECONDS * 1000;
    ld.dataset.started = '1';
    const t0 = performance.now();
    document.body.style.overflow = 'hidden';
    (function tick(now) {
      const p = Math.min(1, (now - t0) / dur);
      const v = Math.round(p * 100);
      bar.style.width = v + '%';
      pct.textContent = v + '%';
      msg.textContent = msgs[Math.min(msgs.length - 1, Math.floor(p * msgs.length))];
      if (p < 1) return requestAnimationFrame(tick);
      setTimeout(() => {
        ld.classList.add('done');
        document.body.style.overflow = '';
        setTimeout(() => ld.remove(), 700);
      }, 250);
    })(t0);
  }

  /* ---------------- Section banners ---------------- */
  function initBanners() {
    $$('.section-header').forEach((h) => {
      const sec = h.closest('section');
      const cfg = sec && art[sec.id];
      if (!cfg) return;
      const link = $(`.nav-link[data-section="${sec.id}"]`);
      const label = link ? link.textContent : sec.id;
      const text = document.createElement('div');
      text.className = 'banner-text';
      text.append($('h2', h));
      text.insertAdjacentHTML('beforeend', `<span class="banner-line"></span><nav class="crumbs" aria-label="Breadcrumb"><a href="#home">Home</a><i></i><span>${label}</span></nav>`);
      h.replaceChildren(text);
      h.insertAdjacentHTML('beforeend', `<div class="banner-art" aria-hidden="true"><div class="orb"></div><div class="core"><i class="fas ${cfg[0]}"></i></div>${cfg[1].map(([ic, l], i) => `<span class="art-chip c${i + 1}"><i class="fas ${ic}"></i>${l}</span>`).join('')}</div>`);
    });
  }

  /* ---------------- Navigation + scroll ---------------- */
  const navbar = $('#navbar'), navMenu = $('#navMenu'), navToggle = $('#navToggle');
  const progress = $('#scrollProgress'), backToTop = $('#backToTop');
  const navLinks = $$('.nav-link'), sections = $$('section[id]');

  function closeMenu() {
    navToggle.setAttribute('aria-expanded', 'false');
    navMenu.classList.remove('active');
    document.body.style.overflow = '';
  }

  function updateActive() {
    const y = window.scrollY + 140;
    let current = 'home';
    sections.forEach((s) => { if (y >= s.offsetTop) current = s.id; });
    navLinks.forEach((l) => l.classList.toggle('active', l.dataset.section === current));
  }

  function onScroll() {
    const y = window.scrollY;
    navbar.classList.toggle('scrolled', y > 80);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    backToTop.classList.toggle('visible', y > 300);
    updateActive();
  }

  function initNav() {
    navToggle.addEventListener('click', () => {
      const open = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!open));
      navMenu.classList.toggle('active');
      document.body.style.overflow = open ? '' : 'hidden';
    });

    document.addEventListener('click', (e) => {
      if (navMenu.classList.contains('active') && !navMenu.contains(e.target) && !navToggle.contains(e.target)) closeMenu();
    });

    $$('a[href^="#"]').forEach((a) => a.addEventListener('click', (e) => {
      const href = a.getAttribute('href');
      if (href.length < 2) return;
      const target = $(href);
      if (!target) return;
      e.preventDefault();
      closeMenu();
      window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - navbar.offsetHeight, behavior: 'smooth' });
      history.pushState(null, '', href);
    }));

    let ticking = false;
    window.addEventListener('scroll', () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => { onScroll(); ticking = false; });
    }, { passive: true });

    backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    onScroll();
  }

  /* ---------------- Reveal on scroll ---------------- */
  function initReveal() {
    const items = $$('.reveal');
    if (!('IntersectionObserver' in window)) { items.forEach((el) => el.classList.add('visible')); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('visible'); io.unobserve(en.target); } });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
    items.forEach((el) => io.observe(el));
  }

  /* ---------------- Contact form ---------------- */
  const toastEl = $('#formToast');
  function toast(msg, type = 'success') {
    toastEl.textContent = msg;
    toastEl.className = `toast ${type} show`;
    toastEl.hidden = false;
    clearTimeout(toast.t);
    toast.t = setTimeout(() => toastEl.classList.remove('show'), 4000);
  }

  function validate(field) {
    const v = field.value.trim();
    const err = field.closest('.form-group').querySelector('.form-error');
    let msg = '';
    if (!v) msg = `${field.name[0].toUpperCase() + field.name.slice(1)} is required`;
    else if (field.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) msg = 'Enter a valid email address';
    field.classList.toggle('error', !!msg);
    err.textContent = msg;
    return !msg;
  }

  function initForm() {
    const form = $('#contactForm');
    const fields = $$('input, textarea', form);
    fields.forEach((f) => {
      f.addEventListener('blur', () => validate(f));
      f.addEventListener('input', () => f.classList.contains('error') && validate(f));
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!fields.map(validate).every(Boolean)) return toast('Fix the highlighted fields', 'error');
      const d = new FormData(form);
      const body = `Name: ${d.get('name')}\nEmail: ${d.get('email')}\n\nMessage:\n${d.get('message')}\n\n---\nSent from portfolio website`;
      window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent('Portfolio contact: ' + d.get('name'))}&body=${encodeURIComponent(body)}`;
      toast('Opening your email app…');
      form.reset();
    });

    const copyBtn = $('.copy-email');
    copyBtn.addEventListener('click', () => {
      if (!navigator.clipboard) return toast('Clipboard not supported in this browser', 'error');
      navigator.clipboard.writeText(EMAIL).then(() => {
        toast('Email copied to clipboard');
        const html = copyBtn.innerHTML;
        copyBtn.innerHTML = '<i class="fas fa-check"></i> Copied';
        setTimeout(() => (copyBtn.innerHTML = html), 2000);
      }).catch(() => toast('Could not copy email', 'error'));
    });
  }

  /* ---------------- Footer year ---------------- */
  function initYear() {
    const el = $('.copyright');
    if (el) el.textContent = el.textContent.replace(/\b20\d{2}\b/, new Date().getFullYear());
  }

  /* ---------------- Start ---------------- */
  function start() {
    [initLoader, render, initBanners, initNav, initReveal, initForm, initYear].forEach((fn) => {
      try { fn(); } catch (err) { console.error(`[Portfolio] ${fn.name} failed:`, err); }
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();