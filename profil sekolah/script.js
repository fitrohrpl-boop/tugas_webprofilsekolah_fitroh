
// 1. Animasi angka statistik
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    observer.unobserve(entry.target);

    const el = entry.target;
    const to = Number(el.dataset.to);
    const start = performance.now();

    function animate(now) {
      const p = Math.min((now - start) / 1200, 1);
      const value = Math.round(to * p).toLocaleString('id-ID');

      el.textContent = value + (p === 1 && to >= 100 ? '+' : '');

      if (p < 1) requestAnimationFrame(animate);
    }

    requestAnimationFrame(animate);
  });
}, { threshold: 0.6 });

document.querySelectorAll('[data-to]').forEach((el) => {
  observer.observe(el);
});

// 2. Hitung mundur PPDB
const target = new Date('2026-12-31T23:59:59+07:00');

function tick() {
  let s = Math.max(0, Math.floor((target - new Date()) / 1000));

  const d = Math.floor(s / 86400);
  s %= 86400;

  const h = Math.floor(s / 3600);
  s %= 3600;

  const m = Math.floor(s / 60);

  document.getElementById('d').textContent = d;
  document.getElementById('h').textContent = h;
  document.getElementById('m').textContent = m;
  document.getElementById('s').textContent = s % 60;
}

tick();
setInterval(tick, 1000);

// 3. Formulir kontak
document.getElementById('f').addEventListener('submit', (e) => {
  e.preventDefault();

  document.getElementById('msg').textContent =
    'Pesan terkirim. Kami membalas dalam 1 hari kerja.';

  e.target.reset();
});

// 4. Animasi Scroll Reveal
const elemenAnimasi = document.querySelectorAll(
  ".about, .stats, .stat, .card, .item, .steps, .contact"
);

elemenAnimasi.forEach((elemen) => {
  elemen.classList.add("reveal");
});

const scrollObserver = new IntersectionObserver(
  (entries, scrollObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        scrollObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.15
  }
);

elemenAnimasi.forEach((elemen) => {
  scrollObserver.observe(elemen);
});
