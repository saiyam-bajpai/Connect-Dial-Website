/* assets/js/modal.js */
document.addEventListener('DOMContentLoaded', () => {
  const modal = document.getElementById('demoModal');
  const openBtns = document.querySelectorAll('.trigger-modal');
  const closeBtn = document.getElementById('modalClose');
  const copyBtn = document.getElementById('copyBtn');
  const callBtn = document.getElementById('callNowBtn');

  if (!modal) return;

  const openModal = (e) => {
    if (e) e.preventDefault();
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden'; // Prevent scroll
  };

  const closeModal = () => {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = ''; // Restore scroll
  };

  openBtns.forEach(btn => btn.addEventListener('click', openModal));
  
  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  
  modal.addEventListener('click', e => {
    if (e.target === modal) closeModal();
  });
  
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeModal();
  });

  // Copy to clipboard
  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      const number = CONFIG.demoNumber;
      navigator.clipboard.writeText(number).then(() => {
        const originalContent = copyBtn.innerHTML;
        copyBtn.innerHTML = '<span style="color: var(--success); font-size: 1.2rem;">✓</span>';
        setTimeout(() => {
          copyBtn.innerHTML = originalContent;
        }, 2000);
      });
    });
  }

  // Call now button
  if (callBtn) {
    callBtn.addEventListener('click', (e) => {
      // The href is set in main.js, but we can ensure it works here too
      window.location.href = `tel:${CONFIG.demoNumberTel}`;
    });
  }
});
