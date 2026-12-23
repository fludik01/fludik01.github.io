// assets/app.js
const DRINKS = [
  { id: "classic-can", name: "Классическая банка 250 мл", region: "Европа", caffeine: 80, sugar: 27, notes: "Базовый вариант без сюрпризов, но сахара многовато." },
  { id: "zero-citrus", name: "Цитрус Zero 500 мл", region: "США", caffeine: 160, sugar: 0, notes: "Бодрит дольше, удобно в дорогу, подсластители на любителя." },
  { id: "matcha-tea", name: "Чайный тоник с гуараной", region: "Япония", caffeine: 95, sugar: 11, notes: "Мягче по ощущениям, меньше резкого отката." },
  { id: "berry-lite", name: "Ягодный лайт 330 мл", region: "Скандинавия", caffeine: 105, sugar: 4, notes: "Компромисс между вкусом и составом." }
];

const REGION_STATS = [
  { region: "Европа", avgCaffeine: 88, avgSugar: 22, share: 31 },
  { region: "США", avgCaffeine: 165, avgSugar: 19, share: 36 },
  { region: "Япония", avgCaffeine: 95, avgSugar: 12, share: 15 },
  { region: "Скандинавия", avgCaffeine: 112, avgSugar: 6, share: 18 }
];

const TIMELINE_EVENTS = [
  { year: "1900–1960s", title: "Аптечные тоники и первые прообразы", text: "Кофеин и сахар начали смешивать с газировкой и экстрактами — формат ещё не был массовым напитком." },
  { year: "1987", title: "Узкая банка и новый позиционирование", text: "Появился формат компактной банки, который закрепили за спортом, ночной учёбой и дорогой." },
  { year: "2000s", title: "Рост сетевого ритейла", text: "Категория вышла за пределы клубов и АЗС, появились вкусовые линейки и крупные объёмы." },
  { year: "2010–2020s", title: "Zero-версии и прозрачность этикеток", text: "Покупатели стали чаще смотреть на мг кофеина на порцию и выбирать варианты без сахара." }
];

const store = {
  getList(key, fallback = []) {
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
    catch { return fallback; }
  },
  setList(key, val) { localStorage.setItem(key, JSON.stringify(val)); }
};

function toggleFav(id) {
  const favs = new Set(store.getList("va_favs"));
  favs.has(id) ? favs.delete(id) : favs.add(id);
  store.setList("va_favs", [...favs]);
  syncCounters();
}

function toggleCompare(id) {
  const cmp = new Set(store.getList("va_cmp", ["classic-can", "zero-citrus", "matcha-tea"]));
  if (cmp.has(id)) cmp.delete(id);
  else if (cmp.size < 4) cmp.add(id);
  store.setList("va_cmp", [...cmp]);
  syncCounters();
}

function syncCounters() {
  const favs = store.getList("va_favs").length;
  const cmp = store.getList("va_cmp", ["classic-can", "zero-citrus", "matcha-tea"]).length;
  document.querySelectorAll("[data-fav-count]").forEach(el => el.textContent = favs);
  document.querySelectorAll("[data-cmp-count]").forEach(el => el.textContent = cmp);
}

function renderHeader(activePage) {
  const links = [
    ["index.html", "Главная"],
    ["catalog.html", "Каталог"],
    ["map.html", "Карта"],
    ["compare.html", "Сравнение"],
    ["lab.html", "Калькулятор"],
    ["timeline.html", "История"]
  ];
  const el = document.getElementById("site-header");
  if (!el) return;
  el.innerHTML = `
    <div class="wrap header-inner">
      <a class="brand" href="index.html"><span class="brand-mark">V</span><span>Volt Atlas</span></a>
      <nav class="nav">
        ${links.map(([href, label]) => `<a href="${href}" class="${activePage === href ? "active" : ""}">${label}</a>`).join("")}
      </nav>
      <div class="actions">
        <a class="pill" href="catalog.html?fav=1">Избранное <strong data-fav-count>0</strong></a>
        <a class="pill accent" href="compare.html">Сравнить <strong data-cmp-count>0</strong></a>
      </div>
    </div>`;
  syncCounters();
}
