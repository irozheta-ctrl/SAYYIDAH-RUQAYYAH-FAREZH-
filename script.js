const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');
menuButton.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.textContent = isOpen ? '×' : '☰';
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open'); menuButton.setAttribute('aria-expanded', 'false'); menuButton.textContent = '☰';
}));
document.getElementById('year').textContent = new Date().getFullYear();

const revealItems = document.querySelectorAll('.about-card,.skill-card,.project-card,.contact-card,.section-heading');
revealItems.forEach(item => item.classList.add('reveal'));
const observer = new IntersectionObserver(entries => entries.forEach(entry => {
  if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
}), { threshold: 0.12 });
revealItems.forEach(item => observer.observe(item));

// Small decorative sparkles appear occasionally without blocking page interaction.
const symbols = ['✧', '♡', '✦', '✿'];
function makeSparkle() {
  const sparkle = document.createElement('span');
  sparkle.className = 'sparkle';
  sparkle.textContent = symbols[Math.floor(Math.random() * symbols.length)];
  sparkle.style.left = `${8 + Math.random() * 84}vw`;
  sparkle.style.top = `${12 + Math.random() * 75}vh`;
  sparkle.style.fontSize = `${10 + Math.random() * 13}px`;
  document.body.appendChild(sparkle);
  setTimeout(() => sparkle.remove(), 1800);
}
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) setInterval(makeSparkle, 1500);
