/* assets/js/form.js */
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('leadForm');
  const successMsg = document.getElementById('formSuccess');
  
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalBtnText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';

    const formData = new FormData(form);
    
    try {
      const response = await fetch(CONFIG.formEndpoint, {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        form.classList.add('hidden');
        successMsg.classList.remove('hidden');
        form.reset();
        submitBtn.textContent = originalBtnText;
        submitBtn.disabled = false;
      } else {
        let errorMsg = 'Oops! There was a problem submitting your form.';
        try {
          const data = await response.json();
          if (data && data.errors) {
            errorMsg = data.errors.map(error => error.message).join(", ");
          }
        } catch (e) {}
        alert(errorMsg);
        submitBtn.disabled = false;
        submitBtn.textContent = originalBtnText;
      }
    } catch (error) {
      alert('Oops! There was a problem submitting your form.');
      submitBtn.disabled = false;
      submitBtn.textContent = originalBtnText;
    }
  });
});
