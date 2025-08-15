document.addEventListener('DOMContentLoaded', () => {
  const y = document.getElementById('year'); if (y) y.textContent = new Date().getFullYear();
  const hero = document.getElementById('heroCarousel');
  if (hero) {
    const carousel = new bootstrap.Carousel(hero);
    document.querySelectorAll('[data-hero-to]').forEach(btn => {
      btn.addEventListener('click', () => {
        const i = parseInt(btn.getAttribute('data-hero-to'), 10) || 0;
        carousel.to(i);
        document.querySelectorAll('.hero-thumbs button').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
      });
    });
    hero.addEventListener('slid.bs.carousel', (e) => {
      const idx = e.to;
      const buttons = document.querySelectorAll('.hero-thumbs button');
      buttons.forEach(b => b.classList.toggle('active', parseInt(b.getAttribute('data-hero-to'),10)===idx));
    });
  }
  document.querySelectorAll('[data-apply-promo]').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-apply-promo');
      const target = document.getElementById(targetId);
      if (target) {
        target.scrollIntoView({behavior:'smooth', block:'center'});
        target.classList.add('highlight');
        setTimeout(()=> target.classList.remove('highlight'), 2400);
      }
    });
  });
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', (ev)=>{
      ev.preventDefault();
      const email = document.getElementById('email').value.trim();
      const pass = document.getElementById('password').value.trim();
      if(!email || !pass){ alert('Por favor completa usuario y contraseña.'); return; }
      alert('Inicio de sesión simulado 👍');
      window.location.href = 'index.html';
    });
  }
});