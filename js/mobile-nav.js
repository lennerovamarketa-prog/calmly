const mobileNav = document.querySelector('.mobile-nav');
const desktopNav = document.querySelector('.desktop-nav');

if (mobileNav) {
  const toggle = mobileNav.querySelector('summary');
  mobileNav.querySelectorAll('nav a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileNav.removeAttribute('open');
    });
  });
  mobileNav.addEventListener('toggle', () => {
    toggle?.setAttribute('aria-expanded', String(mobileNav.open));
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && mobileNav.open) {
      mobileNav.removeAttribute('open');
      toggle?.focus();
    }
  });
}

if (desktopNav) {
  const desktopLinks = desktopNav.querySelectorAll('a');

  desktopLinks.forEach((link) => {
    link.addEventListener('click', () => {
      desktopLinks.forEach((item) => item.removeAttribute('aria-current'));
      link.setAttribute('aria-current', 'page');
    });
  });
}