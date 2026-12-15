const toggle = document.querySelector('#nav-toggle');
const links = document.querySelector('#nav-links');

toggle?.addEventListener('click', () => {
  const open = links?.classList.toggle('expanded');
  toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
});
