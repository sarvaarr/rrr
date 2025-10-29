// script.js — плавный скролл и год в футере
document.addEventListener('DOMContentLoaded', function () {
  // плавный скролл для всех внутренних ссылок
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const targetId = this.getAttribute('href').slice(1);
      const target = document.getElementById(targetId);
      if (target) {
        target.scrollIntoView({behavior: 'smooth', block: 'start'});
        // для доступности ставим фокус
        setTimeout(function () { target.focus({preventScroll:true}); }, 700);
      }
    });
  });

  // текущее год в футере
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // простая анимация логотипа на hover (не обязательна)
  const logoWrap = document.querySelector('.logo-wrap');
  if (logoWrap) {
    logoWrap.addEventListener('mouseenter', () => { logoWrap.style.transform = 'translateY(-6px) scale(1.02)'; });
    logoWrap.addEventListener('mouseleave', () => { logoWrap.style.transform = ''; });
  }
});