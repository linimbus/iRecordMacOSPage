(() => {
  const nav = document.querySelector('.nav');
  const updateNav = () => {
    if (!nav) return;
    nav.style.borderBottomColor = window.scrollY > 8
      ? 'rgba(255, 255, 255, 0.08)'
      : 'transparent';
  };
  updateNav();
  window.addEventListener('scroll', updateNav, { passive: true });
})();
