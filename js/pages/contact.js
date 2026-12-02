document.addEventListener("DOMContentLoaded", async () => {
  initAmbientBackground();
  await Promise.all([renderNavbar("contact"), renderFooter()]);

  const config = await SiteService.getSiteConfig();
  const subEl = document.getElementById("contact-subtitle");
  const metaEl = document.getElementById("contact-direct-meta");

  if (subEl) subEl.textContent = config.contact.subtitle;
  if (metaEl) {
    metaEl.innerHTML = `
      <span>DIRECT EMAIL: <strong>${config.contact.email}</strong></span>
      <button type="button" class="copy-pill" id="copy-email-btn">COPY EMAIL</button>
    `;
    document.getElementById("copy-email-btn").addEventListener("click", async (e) => {
      try {
        await navigator.clipboard.writeText(config.contact.email);
        e.target.textContent = "COPIED ✓";
        setTimeout(() => (e.target.textContent = "COPY EMAIL"), 2000);
      } catch {
        e.target.textContent = config.contact.email;
      }
    });
  }

  const form = document.getElementById("contact-form");
  const feedback = document.getElementById("form-feedback");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const payload = Object.fromEntries(new FormData(form).entries());
    if (!payload.name.trim() || !payload.email.trim() || !payload.message.trim()) {
      feedback.textContent = "ERROR // PLEASE COMPLETE ALL FIELDS.";
      return;
    }

    const submitBtn = form.querySelector('button[type="submit"]');
    if (submitBtn) submitBtn.disabled = true;
    feedback.textContent = "TRANSMITTING...";

    const accessKey = config.web3forms && config.web3forms.accessKey;
    const res = await Web3FormsService.submit(form, payload, accessKey);

    feedback.textContent = res.message;
    if (res.ok) form.reset();
    if (submitBtn) submitBtn.disabled = false;
  });

  bindScrambleTriggers();
});
