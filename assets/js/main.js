/* assets/js/main.js */
document.addEventListener('DOMContentLoaded', () => {

  // ── Populate all [data-config] elements ──
  const populateConfig = () => {
    document.querySelectorAll('[data-config]').forEach(el => {
      const path = el.dataset.config;
      // Get value from CONFIG using path (e.g. "contact.phone")
      const val = path.split('.').reduce((obj, key) => obj && obj[key], CONFIG);
      
      if (val !== undefined) {
        if (el.tagName === 'A') {
          // If it's a link, we might want to set text content or href depending on context
          // but usually for data-config we just set textContent
          el.textContent = val;
        } else {
          el.textContent = val;
        }
      }
    });
  };

  // ── Set specific element attributes ──
  const setDynamicAttributes = () => {
    const setAttr = (id, attr, value) => {
      const el = document.getElementById(id);
      if (el) el.setAttribute(attr, value);
    };

    // Contact links
    setAttr('phoneLink', 'href', `tel:${CONFIG.contact.phoneTel}`);
    setAttr('whatsappLink', 'href', `https://wa.me/${CONFIG.contact.whatsappNum}`);
    setAttr('emailLink', 'href', `mailto:${CONFIG.contact.email}`);
    setAttr('instaLink', 'href', CONFIG.contact.instagram);
    setAttr('linkedinLink', 'href', CONFIG.contact.linkedin);
    
    // Modal call button
    setAttr('callNowBtn', 'href', `tel:${CONFIG.demoNumberTel}`);
    setAttr('heroCallBtn', 'href', `tel:${CONFIG.demoNumberTel}`);
    
    // Footer social links
    setAttr('footerInsta', 'href', CONFIG.contact.instagram);
    setAttr('footerLinkedin', 'href', CONFIG.contact.linkedin);
    setAttr('footerWhatsapp', 'href', `https://wa.me/${CONFIG.contact.whatsappNum}`);
  };

  // ── Render Stats Grid ──
  const renderStats = () => {
    const statsGrid = document.getElementById('statsGrid');
    if (!statsGrid || !CONFIG.stats) return;

    statsGrid.innerHTML = CONFIG.stats.map((stat, index) => {
      // Check if number is actually a number or something like "24/7"
      const isNumeric = !isNaN(parseInt(stat.number)) && !stat.number.includes('/');
      
      return `
        <div class="stat-block glass reveal-scale" data-delay="${index * 0.1}">
          <div class="stat-number gradient-text">
            ${isNumeric 
              ? `<span class="count-up" data-target="${stat.number}">0</span>` 
              : `<span>${stat.number}</span>`
            }<span>${stat.suffix}</span>
          </div>
          <div class="stat-label">${stat.label}</div>
        </div>
      `;
    }).join('');
  };

  // ── Animated Background (Particles & Bubbles) ──
  const initBackground = () => {
    const bubbleContainer = document.getElementById('bubbleContainer');
    const particleContainer = document.getElementById('particleContainer');
    if (!bubbleContainer || !particleContainer) return;

    // Create Bubbles
    for (let i = 0; i < 15; i++) {
      const bubble = document.createElement('div');
      bubble.className = 'bubble';
      const size = Math.random() * 60 + 20;
      bubble.style.width = `${size}px`;
      bubble.style.height = `${size}px`;
      bubble.style.left = `${Math.random() * 100}%`;
      bubble.style.setProperty('--d', `${Math.random() * 20 + 10}s`);
      bubble.style.animationDelay = `${Math.random() * 15}s`;
      bubbleContainer.appendChild(bubble);
    }

    // Create Particles
    for (let i = 0; i < 80; i++) {
      const particle = document.createElement('div');
      particle.className = 'particle';
      particle.style.left = `${Math.random() * 100}%`;
      particle.style.top = `${Math.random() * 100}%`;
      particle.style.setProperty('--t', `${Math.random() * 5 + 2}s`);
      particle.style.animationDelay = `${Math.random() * 5}s`;
      particleContainer.appendChild(particle);
    }
  };

  // Init
  populateConfig();
  setDynamicAttributes();
  renderStats();
  initBackground();

});
