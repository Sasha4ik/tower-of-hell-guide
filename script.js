// =========================================================
// ЛАБОРАТОРНА РОБОТА № 4: Перемикач теми та генератор ідеї
// =========================================================

document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initRandomTip();
});

/* 1. Перемикач теми (Темна / Світла) */
function initThemeToggle() {
  const themeBtn = document.getElementById('theme-toggle');
  if (!themeBtn) return;

  themeBtn.addEventListener('click', () => {
    const isLight = document.body.classList.toggle('light-theme');
    themeBtn.textContent = isLight ? '🌙 Темна тема' : '☀️ Світла тема';
  });
}

/* 2. Генератор випадкової ідеї / поради */
function initRandomTip() {
  const tipBtn = document.getElementById('random-tip-btn');
  const tipText = document.getElementById('random-tip-text');
  if (!tipBtn || !tipText) return;

  const tips = [
    'Не поспішайте перед рухомими лазерами — краще почекати зайву секунду, ніж впасти на початок.',
    'Gravity coil (80 coins) — найкращий перший предмет для новачків.',
    'Тримайте камеру трохи зверху, щоб краще оцінювати відстань до краю платформи.',
    'У режимі Pro Tower використовуйте Speed coil, щоб встигати на рухомі блоки.',
    'Стрибайте з самого краю платформи, щоб отримати максимальну дальність стрибка.'
  ];

  let lastIndex = -1;

  tipBtn.addEventListener('click', () => {
    let index;
    do {
      index = Math.floor(Math.random() * tips.length);
    } while (index === lastIndex);

    lastIndex = index;
    tipText.textContent = tips[index];
  });
}