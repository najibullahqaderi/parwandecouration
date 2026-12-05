document.addEventListener('DOMContentLoaded', () => {
  const content = window.SITE_CONTENT;
  if (!content) return;
  document.querySelectorAll('[data-brand-name]').forEach((el) => { el.textContent = content.brand; });
  document.querySelectorAll('[data-phone]').forEach((el) => { el.textContent = content.phoneDisplay; });
  document.querySelectorAll('[data-phone-link]').forEach((el) => { el.href = `tel:${content.phoneLink}`; });
  document.querySelectorAll('[data-order-link]').forEach((el) => { el.href = content.orderUrl; el.target = '_blank'; el.rel = 'noreferrer'; });
  document.querySelectorAll('[data-whatsapp-link]').forEach((el) => { el.href = content.whatsappUrl; });
  document.querySelectorAll('[data-facebook-link]').forEach((el) => { el.href = content.facebookUrl; });

  const services = document.getElementById('services-grid');
  services.innerHTML = content.services.map((service) => `
    <article class="service-card"><span class="service-icon">${escapeHtml(service.icon)}</span>
      <h3>${escapeHtml(service.title)}</h3><p>${escapeHtml(service.text)}</p></article>`).join('');

  const portfolio = document.getElementById('portfolio-grid');
  portfolio.innerHTML = content.projects.map((project) => `
    <article class="project-card"><div class="project-image">
      <div class="image-placeholder" aria-label="${escapeHtml(project.placeholder || project.title)}"><div class="placeholder-wardrobe"><i></i><i></i><i></i><i></i></div><small>${escapeHtml(project.placeholder || 'تصویر نمونه‌کار را در content.js معرفی کنید')}</small></div>
      ${project.image ? `<img src="${escapeAttr(project.image)}" alt="${escapeHtml(project.title)}" loading="lazy">` : ''}
    </div><div class="project-info"><span class="project-tag">${escapeHtml(project.category || 'نمونه‌کار')}</span><h3>${escapeHtml(project.title)}</h3><p>${escapeHtml(project.description || '')}</p></div></article>`).join('');
  portfolio.querySelectorAll('.project-image img').forEach((image) => {
    image.addEventListener('load', () => { image.previousElementSibling.hidden = true; });
    image.addEventListener('error', () => { image.remove(); });
  });

  document.getElementById('year').textContent = new Date().getFullYear();
  const menuButton = document.querySelector('.menu-toggle');
  const menu = document.querySelector('.nav-links');
  menuButton.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'بستن فهرست' : 'باز کردن فهرست');
  });
  menu.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
    menu.classList.remove('open'); menuButton.setAttribute('aria-expanded', 'false');
  }));
});

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
}
function escapeAttr(value) {
  return escapeHtml(value).replace(/`/g, '&#96;');
}
