import {
  personalDetails,
  heroRoles,
  educationList,
  experienceList,
  skillsData,
  certificatesList,
  achievementsData,
  projectsList
} from './portfolioData.js';

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initMobileMenu();
  populatePersonalDetails();
  initRoleTicker();
  populateAboutDetails();
  populateSkills();
  populateProjects();
  populateTimelines();
  populateCertificates();
  initStatsCounter();
  initScrollReveal();
  initGridInteractiveGlow();
  initContactForm();
  
  // Set current year in footer
  document.getElementById('current-year').textContent = new Date().getFullYear();
});

/* =========================================================================
   1. THEME INITIALIZATION & TOGGLE
   ========================================================================= */
function initTheme() {
  const themeToggle = document.getElementById('theme-toggle');
  const body = document.body;
  
  // Check local storage or system preference
  const savedTheme = localStorage.getItem('portfolio-theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  
  if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
    body.classList.remove('light-theme');
    body.classList.add('dark-theme');
  } else {
    body.classList.add('light-theme');
    body.classList.remove('dark-theme');
  }
  
  themeToggle.addEventListener('click', () => {
    if (body.classList.contains('light-theme')) {
      body.classList.remove('light-theme');
      body.classList.add('dark-theme');
      localStorage.setItem('portfolio-theme', 'dark');
    } else {
      body.classList.remove('dark-theme');
      body.classList.add('light-theme');
      localStorage.setItem('portfolio-theme', 'light');
    }
  });
}

/* =========================================================================
   2. MOBILE NAVIGATION MENU
   ========================================================================= */
function initMobileMenu() {
  const toggle = document.getElementById('mobile-menu-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');
  
  toggle.addEventListener('click', () => {
    toggle.classList.toggle('open');
    navMenu.classList.toggle('open');
  });
  
  // Close menu when a link is clicked
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      toggle.classList.remove('open');
      navMenu.classList.remove('open');
    });
  });
}

/* =========================================================================
   3. PERSONAL DETAILS POPULATION
   ========================================================================= */
function populatePersonalDetails() {
  // Split Name for Hero Title
  const nameParts = personalDetails.name.split(' ');
  // Remove trailing initial if it exists (single character at the end)
  if (nameParts.length > 2 && nameParts[nameParts.length - 1].length === 1) {
    nameParts.pop();
  }
  const firstName = nameParts[0].toUpperCase();
  const lastName = nameParts.slice(1).join(' ').toUpperCase();
  
  document.getElementById('hero-firstname').textContent = firstName || 'MOHAMMED';
  document.getElementById('hero-lastname').textContent = lastName || 'HAANI';
  
  // Bio
  document.getElementById('hero-bio').textContent = personalDetails.bio;
  
  // CTA Links
  const resumeBtn = document.getElementById('resume-btn');
  if (personalDetails.resumeUrl) {
    resumeBtn.href = personalDetails.resumeUrl;
  }
}

/* =========================================================================
   4. ROLE TICKER (TYPEWRITER EFFECT)
   ========================================================================= */
function initRoleTicker() {
  const ticker = document.getElementById('role-ticker');
  if (!heroRoles || heroRoles.length === 0) return;
  
  let roleIdx = 0;
  let charIdx = 0;
  let isDeleting = false;
  let typingSpeed = 100;
  
  function type() {
    const currentRole = heroRoles[roleIdx];
    
    if (isDeleting) {
      ticker.textContent = currentRole.substring(0, charIdx - 1);
      charIdx--;
      typingSpeed = 50; // faster deleting
    } else {
      ticker.textContent = currentRole.substring(0, charIdx + 1);
      charIdx++;
      typingSpeed = 120; // normal typing
    }
    
    // Switch states
    if (!isDeleting && charIdx === currentRole.length) {
      isDeleting = true;
      typingSpeed = 2000; // Pause at full word
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      roleIdx = (roleIdx + 1) % heroRoles.length;
      typingSpeed = 500; // Pause before starting next word
    }
    
    setTimeout(type, typingSpeed);
  }
  
  type();
}

/* =========================================================================
   5. BIOGRAPHY DETAILS PORTION
   ========================================================================= */
function populateAboutDetails() {
  const container = document.getElementById('about-details-container');
  if (!personalDetails.aboutDetails) return;
  
  container.innerHTML = personalDetails.aboutDetails.map(detail => `
    <div class="about-block-card reveal">
      <h4 class="about-block-title">${detail.title}</h4>
      <p class="about-block-desc">${detail.desc}</p>
    </div>
  `).join('');
}

/* =========================================================================
   6. TECH STACK POPULATION
   ========================================================================= */
function populateSkills() {
  const container = document.getElementById('skills-container');
  if (!skillsData) return;
  
  container.innerHTML = skillsData.map(categoryObj => `
    <div class="skills-category-card reveal">
      <h3 class="skills-category-title">${categoryObj.category}</h3>
      <div class="skills-list">
        ${categoryObj.skills.map(skill => `
          <span class="skill-tag">${skill.name}</span>
        `).join('')}
      </div>
    </div>
  `).join('');
}

/* =========================================================================
   7. FEATURED WORKS (PROJECTS) WITH FILTER
   ========================================================================= */
function populateProjects() {
  const container = document.getElementById('projects-container');
  if (!projectsList) return;
  
  // Helper to generate a clean stylized blueprint visual for project images
  function getProjectCoverStyle(projectTitle) {
    // Generate distinct architectural backgrounds for mockups
    const hash = projectTitle.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const rotation = hash % 360;
    const hue = (hash * 37) % 360;
    
    // Create a beautiful premium-gradient overlay matching light/dark modes
    return `background: linear-gradient(${rotation}deg, hsla(${hue}, 80%, 60%, 0.15), hsla(${(hue+180)%360}, 80%, 40%, 0.05)), var(--tag-bg);`;
  }
  
  function getProjectCoverMarkup(project) {
    // We can show dynamic visuals using CSS/HTML structures inside the card
    const style = getProjectCoverStyle(project.title);
    return `
      <div class="project-image-container" style="${style}">
        <div style="position: absolute; inset: 20px; border: 1px dashed var(--border-color); border-radius: 8px; display: flex; flex-direction: column; justify-content: space-between; padding: 15px; opacity: 0.85;">
          <div style="display: flex; justify-content: space-between; font-size: 10px; font-family: var(--font-accent); color: var(--text-tertiary); letter-spacing: 0.1em;">
            <span>SYSTEM BLOCK // v0.27</span>
            <span>OK</span>
          </div>
          <div style="text-align: center; margin: auto;">
            <h4 style="font-family: var(--font-accent); font-size: 1.4rem; font-weight: 800; color: var(--text-color); margin-bottom: 5px;">${project.title}</h4>
            <span style="font-size: 10px; font-family: var(--font-accent); color: var(--text-secondary); background: var(--card-bg); padding: 3px 8px; border-radius: 20px; border: 1px solid var(--border-color);">${project.category}</span>
          </div>
          <div style="display: flex; gap: 8px; align-items: center;">
            <div style="width: 6px; height: 6px; border-radius: 50%; background: var(--text-color);"></div>
            <div style="height: 1px; flex-grow: 1; background: var(--border-color); border-style: dashed;"></div>
            <span style="font-size: 8px; font-family: monospace; color: var(--text-tertiary);">HASH#${Math.floor(Math.random()*100000)}</span>
          </div>
        </div>
      </div>
    `;
  }
  
  function render(filter) {
    container.innerHTML = '';
    const filtered = projectsList.filter(p => filter === 'all' || p.category === filter);
    
    filtered.forEach((p, idx) => {
      const card = document.createElement('div');
      card.className = `project-card reveal`;
      card.innerHTML = `
        ${getProjectCoverMarkup(p)}
        <div class="project-details">
          <div class="project-meta">
            <span class="project-category">${p.category}</span>
            <a href="${p.link}" target="_blank" rel="noopener" class="project-arrow" aria-label="View Source on GitHub">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </a>
          </div>
          <a href="${p.link}" target="_blank" rel="noopener" class="project-title">${p.title}</a>
          <p class="project-desc">${p.description}</p>
          <div class="project-tags">
            ${p.tags.map(t => `<span class="project-tag">${t}</span>`).join('')}
          </div>
        </div>
      `;
      container.appendChild(card);
      
      // Force trigger reveal
      setTimeout(() => {
        card.classList.add('active');
      }, idx * 100);
    });
  }
  
  // Set up tab events
  const filterTabs = document.getElementById('project-filters');
  const buttons = filterTabs.querySelectorAll('.filter-btn');
  
  buttons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      buttons.forEach(b => b.classList.remove('active'));
      e.target.classList.add('active');
      render(e.target.getAttribute('data-filter'));
    });
  });
  
  // Initial render
  render('all');
}

/* =========================================================================
   8. TIMELINE (EDUCATION & EXPERIENCE) POPULATION
   ========================================================================= */
function populateTimelines() {
  const eduContainer = document.getElementById('education-container');
  const expContainer = document.getElementById('experience-container');
  
  if (educationList) {
    eduContainer.innerHTML = educationList.map(edu => `
      <div class="timeline-item reveal">
        <div class="timeline-dot"></div>
        <span class="timeline-duration">${edu.duration}</span>
        <h3 class="timeline-title">${edu.degree}</h3>
        <span class="timeline-org">${edu.institution}</span>
        <p class="timeline-desc">${edu.details} (${edu.cgpa ? 'CGPA: ' + edu.cgpa : ''})</p>
      </div>
    `).join('');
  }
  
  if (experienceList) {
    expContainer.innerHTML = experienceList.map(exp => `
      <div class="timeline-item reveal">
        <div class="timeline-dot"></div>
        <span class="timeline-duration">${exp.duration}</span>
        <h3 class="timeline-title">${exp.role}</h3>
        <span class="timeline-org">${exp.company}</span>
        <p class="timeline-desc">${exp.details}</p>
      </div>
    `).join('');
  }
}

/* =========================================================================
   9. CERTIFICATES POPULATION
   ========================================================================= */
function populateCertificates() {
  const container = document.getElementById('certificates-container');
  if (!certificatesList) return;
  
  container.innerHTML = certificatesList.map(cert => `
    <a href="${cert.link}" target="_blank" rel="noopener" class="cert-card reveal">
      <div class="cert-info">
        <h3 class="cert-title">${cert.title}</h3>
        <span class="cert-issuer">${cert.issuer}</span>
      </div>
      <div style="display: flex; align-items: center; gap: 1rem;">
        <span class="cert-date">${cert.date}</span>
        <span class="project-arrow">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="5" y1="12" x2="19" y2="12"></line>
            <polyline points="12 5 19 12 12 19"></polyline>
          </svg>
        </span>
      </div>
    </a>
  `).join('');
}

/* =========================================================================
   10. METRICS & STATS NUMERICAL COUNTER TICKER
   ========================================================================= */
function initStatsCounter() {
  const container = document.getElementById('achievements-container');
  const numbers = container.querySelectorAll('.ach-number');
  
  // Set targets dynamically based on achievementsData
  document.getElementById('stat-repos').setAttribute('data-target', achievementsData.repos || 15);
  document.getElementById('stat-leetcode').setAttribute('data-target', achievementsData.leetcodeSolved || 540);
  document.getElementById('stat-hackathons').setAttribute('data-target', achievementsData.hackathons || 2);
  document.getElementById('stat-certs').setAttribute('data-target', achievementsData.certifications || 6);

  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        numbers.forEach(num => {
          const target = parseInt(num.getAttribute('data-target'), 10);
          const duration = 1800; // ms
          const stepTime = Math.max(Math.floor(duration / target), 12);
          let current = 0;
          
          const timer = setInterval(() => {
            current += Math.ceil(target / 100);
            if (current >= target) {
              num.textContent = target;
              clearInterval(timer);
            } else {
              num.textContent = current;
            }
          }, stepTime);
        });
        statsObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });
  
  statsObserver.observe(container);
}

/* =========================================================================
   11. SCROLL REVEAL (FADE IN EFFECTS)
   ========================================================================= */
function initScrollReveal() {
  const revealItems = () => {
    const items = document.querySelectorAll('.reveal');
    items.forEach(item => {
      const windowHeight = window.innerHeight;
      const elementTop = item.getBoundingClientRect().top;
      const elementVisible = 100; // px
      
      if (elementTop < windowHeight - elementVisible) {
        item.classList.add('active');
      }
    });
  };
  
  window.addEventListener('scroll', revealItems);
  // Run once to show items in viewport immediately
  setTimeout(revealItems, 300);
  
  // Shrink/blur header on scroll
  const header = document.querySelector('.header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });
}

/* =========================================================================
   12. INTERACTIVE BLUEPRINT BACKGROUND MOUSE GLOW
   ========================================================================= */
function initGridInteractiveGlow() {
  const grid = document.getElementById('grid-bg');
  
  window.addEventListener('mousemove', (e) => {
    // Parallax shifting of background lines slightly based on mouse
    const x = (e.clientX / window.innerWidth - 0.5) * 15; // max 15px shift
    const y = (e.clientY / window.innerHeight - 0.5) * 15;
    
    grid.style.transform = `translate(${x}px, ${y}px)`;
  });
}

/* =========================================================================
   13. CONNECT CONTACT FORM HELPER
   ========================================================================= */
function initContactForm() {
  const form = document.getElementById('contact-form');
  const statusMsg = document.getElementById('form-status-msg');
  const submitBtn = document.getElementById('submit-btn');
  
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    submitBtn.disabled = true;
    submitBtn.textContent = 'SENDING...';
    
    const nameVal = document.getElementById('name').value;
    const emailVal = document.getElementById('email-field').value;
    const subjVal = document.getElementById('subject').value;
    const msgVal = document.getElementById('message').value;
    
    // Log message properties for diagnostic purposes
    console.log('Sending message:', { nameVal, emailVal, subjVal, msgVal });
    
    // Simulate API request
    setTimeout(() => {
      statusMsg.className = 'form-status success';
      statusMsg.textContent = `Thank you, ${nameVal}! Your message has been sent successfully.`;
      
      submitBtn.textContent = 'MESSAGE SENT!';
      form.reset();
      
      setTimeout(() => {
        statusMsg.textContent = '';
        submitBtn.disabled = false;
        submitBtn.textContent = 'SEND MESSAGE →';
      }, 5000);
    }, 1500);
  });
}
