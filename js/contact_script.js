const form = document.querySelector('#brief');
const submit = form?.querySelector('button[type="submit"]');
const status = document.querySelector('#status');

if (form && submit && status) form.addEventListener('submit', async event => {
  event.preventDefault();
  if (submit.disabled) return;
  submit.disabled = true;
  status.textContent = 'Sending your message…';
  try {
    const response = await fetch(form.action, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: new FormData(form)
    });
    if (!response.ok) throw new Error('Submission failed');
    form.reset();
    status.textContent = 'Message sent. Thanks for sharing your project.';
  } catch {
    status.textContent = 'Your message could not be sent. Try again or use the email link.';
  } finally {
    submit.disabled = false;
  }
});
