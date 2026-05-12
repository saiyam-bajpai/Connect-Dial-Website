/* assets/js/scroll.js */
// IntersectionObserver for all scroll-reveal elements
document.addEventListener('DOMContentLoaded', () => {

  const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  };

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const delay = parseFloat(el.dataset.delay || 0);
        setTimeout(() => {
          el.classList.add('visible');
        }, delay * 1000);
      } else {
        entry.target.classList.remove('visible');
      }
    });
  }, observerOptions);

  document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale')
    .forEach(el => revealObserver.observe(el));

  // Connector lines drawing animation
  const lineObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        lineObserver.unobserve(e.target);
      }
    });
  }, { threshold: 0.5 });
  
  document.querySelectorAll('.connector-line').forEach(el => lineObserver.observe(el));

  // Count-up animation for stats
  const countObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      
      const el = entry.target;
      const target = parseInt(el.dataset.target);
      if (isNaN(target)) return;
      
      let start = 0;
      const duration = 2000;
      const startTime = performance.now();
      
      const step = (now) => {
        const progress = Math.min((now - startTime) / duration, 1);
        const currentCount = Math.floor(progress * target);
        el.textContent = currentCount;
        
        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          el.textContent = target;
        }
      };
      
      requestAnimationFrame(step);
      countObserver.unobserve(el);
    });
  }, { threshold: 0.5 });
  
  document.querySelectorAll('.count-up').forEach(el => countObserver.observe(el));

});
