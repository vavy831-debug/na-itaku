(() => {
  const menu = document.querySelector('#menu'), nav = document.querySelector('header nav');
  if (menu && nav) menu.addEventListener('click', () => menu.setAttribute('aria-expanded', nav.classList.toggle('open')));
  const get = key => { try { return localStorage.getItem('itaka.' + key); } catch { return null; } };
  const set = (key, value) => { try { localStorage.setItem('itaka.' + key, value); return true; } catch { return false; } };
  const size = n => { n = Math.max(17, Math.min(30,n)); document.body.style.setProperty('--size',n+'px'); set('size',n); };
  if (get('size')) size(Number(get('size')) || 21);
  document.querySelectorAll('[data-size]').forEach(b => b.addEventListener('click', () => {
    const text = document.querySelector('.text');
    if (text) size(parseFloat(getComputedStyle(text).fontSize) + Number(b.dataset.size));
  }));
  const save = document.querySelector('[data-save]');
  if (save) {
    if (get('last') === save.dataset.save) save.textContent = 'Глава сохранена';
    save.addEventListener('click', () => { save.textContent = set('last',save.dataset.save) ? 'Глава сохранена' : 'Хранение недоступно'; });
  }
  const search = document.querySelector('#library-search');
  if (search) search.addEventListener('input', () => {
    const q = search.value.trim().toLocaleLowerCase('ru');
    document.querySelectorAll('#library-list > div').forEach(el => { el.hidden = !el.textContent.toLocaleLowerCase('ru').includes(q); });
  });
})();
