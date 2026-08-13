const button = document.querySelector('.menu-button');
const menu = document.querySelector('.menu');
button.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  button.setAttribute('aria-expanded', open);
});
document.querySelectorAll('.menu a').forEach((link) => link.addEventListener('click', () => {
  menu.classList.remove('open');
  button.setAttribute('aria-expanded', 'false');
}));
