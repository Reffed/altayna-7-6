/* 7.6 «Фотожурнал»: строка «выпуска» на обложке, номера разделов, фото-вставки во всю ширину между разделами главной */
document.addEventListener('DOMContentLoaded', () => {
  const hero = document.querySelector('.hero');
  if (!hero) return;
  hero.insertAdjacentHTML('beforeend', '<div class="x76-issue" aria-hidden="true"><div class="wrap"><span>Алтайна · журнал и магазин</span><span>Выпуск № 1 · Зима 2026</span><span>Алтай · 12 кадров</span></div></div>');

  // номера разделов «01 —», «02 —» … у подзаголовков главной
  let k = 0;
  document.querySelectorAll('body > section:not(.hero):not(.panorama) .eyebrow').forEach(e => {
    if (e.closest('.soon')) return;
    e.dataset.no = String(++k).padStart(2, '0');
  });

  // фото-вставки: после какого раздела → фото, кадр, подпись
  const BANDS = [
    ['#lines', 'river-rapid', '03', 'Бурная река среди алтайских гор', 'Вода с ледников — холодная и чистая. Из таких мест и приходит идея «умной природной» косметики.'],
    ['.berries', 'emerald-lake', '05', 'Изумрудное озеро среди снегов', 'Даже летом рядом с водой лежит снег — отсюда этот холодный бирюзовый цвет.'],
    ['#map', 'chuya-road', '08', 'Тихий свет на Чуйском тракте', 'Главная дорога Алтая: от Бийска до границы с Монголией — больше 600 км видов.'],
    ['#postTrack', 'multa-stones', '10', 'Вершины над бирюзовым озером', 'Мультинские озёра: сюда идут пешком — и возвращаются другими.'],
  ];
  for (const [sel, img, no, t, sub] of BANDS) {
    const sec = document.querySelector(sel)?.closest('section'); if (!sec) continue;
    sec.insertAdjacentHTML('afterend', `<figure class="x76-band"><img src="img/photo/${img}.webp" alt="${t}">
      <figcaption><div class="wrap"><span class="t">${t}<small>${sub}</small></span><span class="fr">кадр ${no} / 12</span></div></figcaption></figure>`);
  }
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .25 });
  document.querySelectorAll('.x76-band').forEach(b => io.observe(b));
});
