document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initTipsApp();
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

/* 2. Робота з REST API порад через Fetch API (async/await) */
function initTipsApp() {
  const tipsListEl = document.getElementById('tips-list');
  const tipForm = document.getElementById('tip-form');
  const statusEl = document.getElementById('form-status');
  if (!tipsListEl || !tipForm) return;

  async function loadTips() {
    try {
      const response = await fetch('/api/tips');
      if (!response.ok) throw new Error('Не вдалося завантажити поради');
      const tips = await response.json();
      renderTips(tips);
    } catch (err) {
      tipsListEl.innerHTML = `<p class="error-text">${err.message}</p>`;
    }
  }

  function renderTips(tips) {
    tipsListEl.innerHTML = '';
    if (tips.length === 0) {
      tipsListEl.innerHTML = '<p>Порад ще немає. Будьте першим!</p>';
      return;
    }

    tips.forEach((tip) => {
      const card = document.createElement('article');
      card.className = 'tip-card';
      card.innerHTML = `
        <div class="tip-card-header">
          <strong>${escapeHtml(tip.author)}</strong>
          <span class="tip-badge">${escapeHtml(tip.tower)}</span>
        </div>
        <p>${escapeHtml(tip.text)}</p>
        <button type="button" class="btn-delete" data-id="${tip.id}">Видалити</button>
      `;
      tipsListEl.appendChild(card);
    });
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  tipForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    const author = document.getElementById('tip-author').value.trim();
    const tower = document.getElementById('tip-tower').value;
    const text = document.getElementById('tip-text').value.trim();

    try {
      const response = await fetch('/api/tips', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ author, tower, text })
      });
      const data = await response.json();

      if (!response.ok) {
        statusEl.textContent = data.error || 'Помилка додавання';
        statusEl.className = 'form-status is-error';
        return;
      }

      statusEl.textContent = 'Пораду успішно збережено в базі даних!';
      statusEl.className = 'form-status is-success';
      tipForm.reset();
      await loadTips();
    } catch (err) {
      statusEl.textContent = 'Помилка з’єднання із сервером.';
      statusEl.className = 'form-status is-error';
    }
  });

  tipsListEl.addEventListener('click', async (event) => {
    const btn = event.target.closest('.btn-delete');
    if (!btn) return;
    const id = btn.dataset.id;

    try {
      const response = await fetch(`/api/tips/${id}`, { method: 'DELETE' });
      if (response.ok) {
        await loadTips();
      }
    } catch (err) {
      console.error(err);
    }
  });

  loadTips();
}