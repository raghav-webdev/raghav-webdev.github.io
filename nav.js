(function () {
  const nav = document.querySelector('.navbar');
  const burger = document.getElementById('hamburger');
  if (!nav || !burger) return;

  function setOpen(open) {
    nav.classList.toggle('menu-open', open);
    burger.setAttribute('aria-expanded', String(open));
  }

  burger.addEventListener('click', () => setOpen(!nav.classList.contains('menu-open')));

  nav.querySelectorAll('.nav-links a').forEach(a =>
    a.addEventListener('click', () => setOpen(false))
  );

  document.addEventListener('keydown', e => { if (e.key === 'Escape') setOpen(false); });
  document.addEventListener('click', e => { if (!nav.contains(e.target)) setOpen(false); });
  window.addEventListener('resize', () => { if (window.innerWidth > 900) setOpen(false); });
})();
