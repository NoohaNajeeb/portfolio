/* ==========================================================================
   NOOHA NAJEEB PORTFOLIO — INTERACTIVE JAVASCRIPT
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Dynamic Footer Year
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // 2. Typing Effect for Professional Identity
  const typingEl = document.getElementById('typing-text');
  const phrases = [
    'Computer Science Engineering Student',
    'Aspiring Developer',
    'Tech Enthusiast'
  ];
  let phraseIdx = 0;
  let charIdx = 0;
  let isDeleting = false;

  function typeLoop() {
    if (!typingEl) return;
    const current = phrases[phraseIdx];
    typingEl.textContent = current.substring(0, charIdx);

    if (!isDeleting && charIdx < current.length) {
      charIdx++;
      setTimeout(typeLoop, 70);
    } else if (isDeleting && charIdx > 0) {
      charIdx--;
      setTimeout(typeLoop, 40);
    } else {
      isDeleting = !isDeleting;
      if (!isDeleting) phraseIdx = (phraseIdx + 1) % phrases.length;
      setTimeout(typeLoop, isDeleting ? 1400 : 350);
    }
  }
  typeLoop();

  // 3. Theme Toggle (Pastel Light Default)
  const themeToggle = document.getElementById('theme-toggle');
  const root = document.documentElement;
  const savedTheme = localStorage.getItem('nn-theme') || 'light';
  root.setAttribute('data-theme', savedTheme);

  themeToggle?.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    root.setAttribute('data-theme', next);
    localStorage.setItem('nn-theme', next);
  });

  // 4. Mobile Hamburger Menu
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('nav-links');

  hamburger?.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', String(isOpen));
  });

  document.querySelectorAll('.nav-link').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks?.classList.remove('open');
      hamburger?.setAttribute('aria-expanded', 'false');
    });
  });

  // 5. Scroll Reveal & Active Nav Highlighting
  const revealEls = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    { threshold: 0.12 }
  );
  revealEls.forEach((el) => revealObserver.observe(el));

  const sections = document.querySelectorAll('main section[id]');
  const navItems = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    const scrollPos = window.scrollY + 140;
    sections.forEach((sec) => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      const id = sec.getAttribute('id');
      if (scrollPos >= top && scrollPos < top + height) {
        navItems.forEach((item) => {
          item.classList.toggle('active', item.dataset.section === id);
        });
      }
    });
  });

  // 6. Skill Category Tabs
  const tabBtns = document.querySelectorAll('.tab-btn');
  const skillCards = document.querySelectorAll('.skill-card');

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      tabBtns.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      const cat = btn.dataset.category;
      skillCards.forEach((card) => {
        const match = cat === 'all' || card.dataset.category === cat;
        card.classList.toggle('hidden', !match);
      });
    });
  });

  // 7. Project Category Filters
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;
      projectCards.forEach((card) => {
        const categories = card.dataset.category.split(' ');
        const match = filter === 'all' || categories.includes(filter);
        card.classList.toggle('hidden', !match);
      });
    });
  });

  // 8. 3D Tilt Hover Effect on Project Cards
  document.querySelectorAll('.tilt-card').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(800px) rotateX(${(-y * 6).toFixed(2)}deg) rotateY(${(x * 6).toFixed(2)}deg) translateY(-4px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  // 9. Project Detail Modal
  const projectData = {
    efarm: {
      badge: 'Hackathon · Social Impact',
      title: 'eFarm',
      preview: '🌾 eFarm — Project Screenshot Placeholder',
      description:
        'A solution focused on strengthening market linkage and price discovery for farmers. Built to help bridge the gap between agricultural producers and transparent market pricing.',
      tech: ['HTML', 'CSS', 'JavaScript', 'Add Backend / API'],
      github: 'https://github.com/your-username/efarm',
      demo: '#'
    },
    'smart-load': {
      badge: 'Academic · Hardware / IoT',
      title: 'Smart Load Monitoring System',
      preview: '⚡ Smart Load Monitoring System — Image Placeholder',
      description:
        'A system designed to monitor electrical loads in real time and prevent overloading, enhancing safety and energy awareness.',
      tech: ['C', 'Sensors / IoT', 'Microcontroller'],
      github: 'https://github.com/your-username/smart-load-monitoring',
      demo: '#'
    },
    'future-exp': {
      badge: 'Future Experiment',
      title: 'Upcoming Experiment',
      preview: '✨ AI & Full Stack Experiment Placeholder',
      description:
        'An upcoming project exploring Artificial Intelligence, Data Analytics, and modern Full Stack Web Development.',
      tech: ['Python', 'AI / ML', 'Web'],
      github: 'https://github.com/your-username',
      demo: '#'
    }
  };

  const modal = document.getElementById('project-modal');
  const modalClose = document.getElementById('modal-close');

  document.querySelectorAll('.view-project-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const data = projectData[btn.dataset.project];
      if (!data || !modal) return;

      document.getElementById('modal-badge').textContent = data.badge;
      document.getElementById('modal-title').textContent = data.title;
      document.getElementById('modal-preview').textContent = data.preview;
      document.getElementById('modal-description').textContent = data.description;
      document.getElementById('modal-github').href = data.github;
      document.getElementById('modal-demo').href = data.demo;

      const techContainer = document.getElementById('modal-tech');
      techContainer.innerHTML = data.tech.map((t) => `<span>${t}</span>`).join('');

      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
    });
  });

  function closeModal() {
    modal?.classList.remove('open');
    modal?.setAttribute('aria-hidden', 'true');
  }

  modalClose?.addEventListener('click', closeModal);
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  // 10. Contact Form Feedback
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');

  contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name')?.value.trim();
    if (formStatus) {
      formStatus.textContent = `Thank you, ${name || 'friend'}! Your message has been noted.`;
    }
    contactForm.reset();
  });

  // 11. Subtle Animated Pastel Particles Canvas
  const canvas = document.getElementById('particles-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let particles = [];
    const colors = ['#C9B6F0', '#B8D8F0', '#F7DCE8', '#DDF0E6'];

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    for (let i = 0; i < 28; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 3 + 1.5,
        dx: (Math.random() - 0.5) * 0.4,
        dy: (Math.random() - 0.5) * 0.4,
        color: colors[i % colors.length]
      });
    }

    function animateParticles() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.dx;
        p.y += p.dy;
        if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.dy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = 0.55;
        ctx.fill();
      });
      requestAnimationFrame(animateParticles);
    }
    animateParticles();
  }
});
