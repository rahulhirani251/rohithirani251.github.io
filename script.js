/* =============================================
   PORTFOLIO SCRIPT
   Renders everything from portfolioData (data.js)
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  renderNavbar();
  renderHero();
  renderAbout();
  renderSkills();
  renderProjects();
  renderEducation();
  renderCertifications();
  renderContact();
  renderFooter();
  initCvButtons();
  initCursor();
  initScrollEffects();
  initHamburger();
  initNavScroll();
  initRevealObserver();
});

/* =============================================
   THEME
   ============================================= */
function initTheme() {
  const saved = localStorage.getItem('theme') || 'dark';
  document.documentElement.setAttribute('data-theme', saved);
  updateThemeIcon(saved);

  document.getElementById('themeToggle').addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
    updateThemeIcon(next);
  });
}
function updateThemeIcon(theme) {
  const icon = document.querySelector('.theme-icon');
  if (icon) icon.textContent = theme === 'dark' ? '☀️' : '🌙';
}

/* =============================================
   NAVBAR
   ============================================= */
function renderNavbar() {
  const { name, contact, cvFileName } = portfolioData;
  const initials = name.split(' ').map(n => n[0]).join('');

  // Logo — image logo
  const logo = document.getElementById('navLogo');
  logo.innerHTML = `<img src="logo.svg" alt="RK Logo" class="nav-logo-img" />`;

  // Links — updated with Education & Certifications
  const links = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Education', href: '#education' },
    { label: 'Contact', href: '#contact' }
  ];

  const navLinks = document.getElementById('navLinks');
  navLinks.innerHTML = links.map(l => `<li><a href="${l.href}">${l.label}</a></li>`).join('');

  const mobileNav = document.getElementById('mobileNavLinks');
  mobileNav.innerHTML = links.map(l => `<li><a href="${l.href}" class="mobile-link">${l.label}</a></li>`).join('');

  // CTA
  const waUrl = buildWhatsAppUrl();
  const cta = document.getElementById('navCta');
  cta.textContent = 'Hire Me';
  cta.addEventListener('click', () => window.open(waUrl, '_blank'));

  // Mobile links close menu
  document.querySelectorAll('.mobile-link').forEach(a => {
    a.addEventListener('click', closeMobileMenu);
  });
}

/* =============================================
   HERO
   ============================================= */
function renderHero() {
  const { name, title, tagline, contact } = portfolioData;
  const firstName = name.split(' ')[0];
  const lastName = name.split(' ').slice(1).join(' ');

  // Badge
  document.getElementById('heroBadge').textContent = `✦ Available for work`;

  // Name
  document.getElementById('heroName').innerHTML =
    `<span class="highlight">${firstName}</span><br>${lastName}`;

  // Tagline
  document.getElementById('heroTagline').textContent = tagline;

  // WhatsApp button
  const waUrl = buildWhatsAppUrl();
  const heroWa = document.getElementById('heroWhatsapp');
  heroWa.href = waUrl;

  // Code card
  const card = document.getElementById('codeCard');
  card.innerHTML = `
    <div class="code-card-bar">
      <span class="code-dot dot-r"></span>
      <span class="code-dot dot-y"></span>
      <span class="code-dot dot-g"></span>
    </div>
    <div class="code-line"><span class="c-comment">// ${name}</span></div>
    <div class="code-line"><span class="c-key">const</span> <span class="c-str">developer</span> = {</div>
    <div class="code-line">&nbsp; role: <span class="c-arr">"${title}"</span>,</div>
    <div class="code-line">&nbsp; skills: <span class="c-fn">[</span><span class="c-arr">${portfolioData.skills.slice(0,3).map(s=>'"'+s.name+'"').join(', ')}</span><span class="c-fn">]</span>,</div>
    <div class="code-line">&nbsp; projects: <span class="c-arr">${portfolioData.projects.length}</span>,</div>
    <div class="code-line">&nbsp; available: <span class="c-str">true</span>,</div>
    <div class="code-line">&nbsp; contact: <span class="c-fn">() =></span> <span class="c-arr">"WhatsApp"</span></div>
    <div class="code-line">};</div>
    <br>
    <div class="code-line"><span class="c-comment">// Let's build something great!</span></div>
  `;
}

/* =============================================
   ABOUT
   ============================================= */
function renderAbout() {
  const { about } = portfolioData;

  const paragraphs = about.split('\n\n').filter(p => p.trim());
  const aboutText = document.getElementById('aboutText');
  aboutText.innerHTML = paragraphs.map(p => `<p class="about-para reveal">${p.trim()}</p>`).join('');

  const stats = [
    { number: '3+', label: 'Years Experience' },
    { number: portfolioData.projects.length + '+', label: 'Projects Built' },
    { number: portfolioData.skills.length + '+', label: 'Technologies' },
    { number: '100%', label: 'Client Satisfaction' }
  ];

  const aboutStats = document.getElementById('aboutStats');
  aboutStats.innerHTML = stats.map(s => `
    <div class="stat-card reveal">
      <div class="stat-number">${s.number}</div>
      <div class="stat-label">${s.label}</div>
    </div>
  `).join('');
}

/* =============================================
   SKILLS
   ============================================= */
function renderSkills() {
  const { skills } = portfolioData;
  const grid = document.getElementById('skillsGrid');

  grid.innerHTML = skills.map((skill, i) => {
    const s = typeof skill === 'string' ? { name: skill, icon: '💡' } : skill;
    return `
      <div class="skill-chip reveal" style="animation-delay:${i * 0.05}s">
        <span class="skill-icon">${s.icon}</span>
        <span>${s.name}</span>
      </div>
    `;
  }).join('');
}

/* =============================================
   PROJECTS
   ============================================= */
function renderProjects() {
  const { projects } = portfolioData;
  const grid = document.getElementById('projectsGrid');

  grid.innerHTML = projects.map((proj, i) => {
    const techTags = (proj.tech || []).map(t => `<span class="tech-tag">${t}</span>`).join('');
    const imgSrc = proj.image || `https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&q=80`;

    return `
      <article class="project-card reveal" style="animation-delay:${i * 0.1}s">
        <div class="project-img-wrap">
          <img src="${imgSrc}" alt="${proj.title}" loading="lazy" />
          <div class="project-img-overlay"></div>
        </div>
        <div class="project-body">
          <h3 class="project-title">${proj.title}</h3>
          <p class="project-desc">${proj.description}</p>
          <div class="project-tech">${techTags}</div>
        </div>
        <div class="project-links">
          ${proj.live && proj.live !== '#' ? `<a href="${proj.live}" target="_blank" rel="noopener" class="project-link live">↗ Live Demo</a>` : `<span class="project-link live" style="opacity:0.5;cursor:default">↗ Live Demo</span>`}
          ${proj.github && proj.github !== '#' ? `<a href="${proj.github}" target="_blank" rel="noopener" class="project-link github">⎇ GitHub</a>` : `<span class="project-link github" style="opacity:0.5;cursor:default">⎇ GitHub</span>`}
        </div>
      </article>
    `;
  }).join('');
}

/* =============================================
   CONTACT
   ============================================= */
function renderContact() {
  const { contact, name } = portfolioData;
  const waUrl = buildWhatsAppUrl();
  const wrap = document.getElementById('contactWrap');

  wrap.innerHTML = `
    <div class="reveal">
      <h3 class="contact-headline">Ready to build something<br>remarkable together?</h3>
      <p class="contact-sub" style="margin-top:0.75rem">
        Drop me a message on WhatsApp — I typically respond within a few hours.
        Let's discuss your project, idea, or opportunity.
      </p>
    </div>

    <div class="contact-whatsapp-card reveal">
      <div class="wa-card-label">Direct Message</div>
      <div class="wa-card-text">Chat with me on WhatsApp</div>
      <div class="wa-card-sub">Get a response within hours, not days.</div>
      <a href="${waUrl}" target="_blank" rel="noopener" class="wa-btn-large">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="#25D366"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
        Open WhatsApp Chat
      </a>
    </div>

    <div class="contact-links reveal">
      ${contact.email ? `
        <a href="mailto:${contact.email}" class="contact-link-item">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M2 7l10 7 10-7"/></svg>
          ${contact.email}
        </a>
      ` : ''}
      ${contact.phone ? `
        <a href="tel:${contact.phone}" class="contact-link-item">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>
          ${contact.phone}
        </a>
      ` : ''}
      ${contact.github ? `
        <a href="${contact.github}" target="_blank" rel="noopener" class="contact-link-item">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>
          GitHub
        </a>
      ` : ''}
      ${contact.linkedin ? `
        <a href="${contact.linkedin}" target="_blank" rel="noopener" class="contact-link-item">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
          LinkedIn
        </a>
      ` : ''}
    </div>

    <div class="cv-download-card reveal">
      <div class="cv-download-text">
        <h4>📄 Want my full CV?</h4>
        <p>Download my complete resume with all details — education, projects, skills & certifications.</p>
      </div>
      <a href="${portfolioData.cvFileName || 'Rohit_Hirani_CV.pdf'}"
         id="contactCvBtn"
         download
         class="btn-cv-large">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
        Download CV
      </a>
    </div>
  `;
}

/* =============================================
   FOOTER
   ============================================= */
function renderFooter() {
  const { name } = portfolioData;
  const year = new Date().getFullYear();
  const footer = document.getElementById('footer');
  footer.innerHTML = `
    <div class="footer-left">
      <img src="logo.svg" alt="RK Logo" class="footer-logo-img" />
      <span>© ${year} <span class="footer-name">${name}</span>. All rights reserved.</span>
    </div>
    <span class="footer-credit">Built with <span>♥</span> and lots of coffee</span>
  `;
}

/* =============================================
   WHATSAPP URL BUILDER
   ============================================= */
function buildWhatsAppUrl() {
  const { whatsapp, whatsappMessage } = portfolioData.contact;
  const msg = encodeURIComponent(whatsappMessage || 'Hi! I found your portfolio and would love to connect.');
  return `https://wa.me/${whatsapp}?text=${msg}`;
}

/* =============================================
   CUSTOM CURSOR
   ============================================= */
function initCursor() {
  const cursor = document.getElementById('cursor');
  const follower = document.getElementById('cursorFollower');
  if (!cursor || !follower) return;

  let mouseX = 0, mouseY = 0;
  let followerX = 0, followerY = 0;

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.left = mouseX + 'px';
    cursor.style.top = mouseY + 'px';
  });

  function animateFollower() {
    followerX += (mouseX - followerX) * 0.12;
    followerY += (mouseY - followerY) * 0.12;
    follower.style.left = followerX + 'px';
    follower.style.top = followerY + 'px';
    requestAnimationFrame(animateFollower);
  }
  animateFollower();

  document.querySelectorAll('a, button, .skill-chip, .project-card, .stat-card').forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
  });
}

/* =============================================
   SCROLL EFFECTS
   ============================================= */
function initScrollEffects() {
  const sections = document.querySelectorAll('.section');
  const navLinks = document.querySelectorAll('.nav-links a');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(a => {
          a.classList.toggle('active', a.getAttribute('href') === `#${id}`);
        });
      }
    });
  }, { rootMargin: '-40% 0px -40% 0px' });

  sections.forEach(s => observer.observe(s));
}

function initNavScroll() {
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });
}

/* =============================================
   REVEAL ON SCROLL
   ============================================= */
function initRevealObserver() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  // Observe after a tick so dynamic content is ready
  setTimeout(() => {
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
  }, 100);
}

/* =============================================
   HAMBURGER MENU
   ============================================= */
function initHamburger() {
  const btn = document.getElementById('hamburger');
  const menu = document.getElementById('mobileMenu');
  btn.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('open');
    btn.classList.toggle('active', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });
}
function closeMobileMenu() {
  document.getElementById('mobileMenu').classList.remove('open');
  document.getElementById('hamburger').classList.remove('active');
  document.body.style.overflow = '';
}

// Smooth scrolling for all anchor links
document.addEventListener('click', e => {
  const link = e.target.closest('a[href^="#"]');
  if (!link) return;
  const target = document.querySelector(link.getAttribute('href'));
  if (target) {
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth' });
  }
});

/* =============================================
   CV DOWNLOAD BUTTONS
   ============================================= */
function initCvButtons() {
  const { cvFileName } = portfolioData;
  const cvPath = cvFileName || 'Rohit_Hirani_CV.pdf';

  // Nav CV button
  const navBtn = document.getElementById('navCvBtn');
  if (navBtn) { navBtn.href = cvPath; navBtn.setAttribute('download', cvPath); }

  // Hero CV button
  const heroBtn = document.getElementById('heroCvBtn');
  if (heroBtn) { heroBtn.href = cvPath; heroBtn.setAttribute('download', cvPath); }

  // Contact CV button
  const contactBtn = document.getElementById('contactCvBtn');
  if (contactBtn) { contactBtn.href = cvPath; contactBtn.setAttribute('download', cvPath); }
}

/* =============================================
   EDUCATION
   ============================================= */
function renderEducation() {
  const { education } = portfolioData;
  const grid = document.getElementById('eduGrid');
  if (!grid || !education) return;

  grid.innerHTML = education.map(e => `
    <div class="edu-card reveal">
      <div>
        <div class="edu-degree">${e.degree}</div>
        <div class="edu-inst">${e.institution}</div>
        ${e.subjects && e.subjects.length ? `
        <div class="edu-subjects">
          ${e.subjects.map(s => `<span class="edu-sub">${s}</span>`).join('')}
        </div>` : ''}
      </div>
      <div class="edu-right">
        <div class="edu-year">${e.year}</div>
        <span class="edu-badge">${e.status}</span>
      </div>
    </div>
  `).join('');
}

/* =============================================
   CERTIFICATIONS
   ============================================= */
function renderCertifications() {
  const { certifications } = portfolioData;
  const grid = document.getElementById('certGrid');
  if (!grid || !certifications) return;

  grid.innerHTML = certifications.map(c => `
    <div class="cert-card reveal">
      <div class="cert-icon">🏆</div>
      <div>
        <div class="cert-name">${c.name}</div>
        <div class="cert-issuer">${c.issuer}</div>
        <div class="cert-desc">${c.description}</div>
        <div class="cert-year">📅 ${c.year}</div>
      </div>
    </div>
  `).join('');
}
