// Shared script for cordevra.com feature pages and blog (no libraries).

// nav: dark over the page hero, light after it (same behavior as the home page)
const nav = document.getElementById('nav'), hero = document.querySelector('.phero');
if (nav && hero) {
  const setNav = () => nav.classList.toggle('light', hero.getBoundingClientRect().bottom < 80);
  addEventListener('scroll', setNav, {passive:true}); setNav();
}

// Free-trial sign-up (Dec 19, 2026: sign-up is open, no more waitlist): the email box opens the app's sign-up page.
const SIGNUP = 'https://app.cordevra.com/register';
document.querySelectorAll('.js-waitlist').forEach(form => {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const input = form.querySelector('input[type=email]');
    const email = input.value.trim();
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { input.focus(); input.style.color = '#DC2626'; setTimeout(() => input.style.color = '', 1200); return }
    location.href = SIGNUP + (email ? '?email=' + encodeURIComponent(email) : '');
  });
});
