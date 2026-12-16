const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open'); menuButton.setAttribute('aria-expanded', 'false');
  }));
}
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

// Make project cards open from anywhere, while preserving links and download controls inside them.
document.querySelectorAll('.project-card').forEach((card) => {
  const openCard = () => {
    const explicitUrl = card.dataset.cardUrl;
    const firstLink = card.querySelector('.project-body a[href]');
    const destination = explicitUrl || (firstLink && firstLink.getAttribute('href'));
    if (!destination) {
      const title = card.querySelector('h3')?.textContent?.trim() || 'Project';
      const description = card.querySelector('.project-body p')?.textContent?.trim() || 'Project details';
      const tags = [...card.querySelectorAll('.tags span')].map((tag) => tag.textContent.trim()).join(' · ');
      const dialog = document.createElement('dialog');
      dialog.className = 'project-dialog';
      dialog.innerHTML = `<div class="dialog-inner"><button class="dialog-close" aria-label="Close project details">×</button><span class="kicker">PROJECT OVERVIEW</span><h2></h2><p></p><small></small></div>`;
      dialog.querySelector('h2').textContent = title;
      dialog.querySelector('p').textContent = description;
      dialog.querySelector('small').textContent = tags;
      document.body.appendChild(dialog);
      dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
      dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
      dialog.addEventListener('close', () => dialog.remove());
      dialog.showModal();
      return;
    }
    if (/\.pbix$/i.test(destination)) { window.location.href = destination; return; }
    const isExternal = /^https?:\/\//i.test(destination);
    if (isExternal) window.open(destination, '_blank', 'noopener,noreferrer');
    else window.location.href = destination;
  };
  card.addEventListener('click', (event) => {
    if (event.target.closest('a, button, input, select, textarea')) return;
    openCard();
  });
  card.addEventListener('keydown', (event) => {
    if (event.target !== card || !['Enter', ' '].includes(event.key)) return;
    event.preventDefault();
    openCard();
  });
});
