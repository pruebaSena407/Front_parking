// Controles de accesibilidad con persistencia en localStorage
(function(){
  const STORAGE_KEY = 'a11y_prefs_v1';
  const root = document.documentElement;
  const prefs = loadPrefs();

  applyPrefs(prefs);

  function loadPrefs(){
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}; } catch { return {}; }
  }
  function savePrefs(newPrefs){
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newPrefs));
  }
  function applyPrefs(p){
    toggleClass('a11y-contrast', !!p.contrast);
    toggleClass('a11y-text-lg', !!p.textLg);
    toggleClass('a11y-underline-links', !!p.underlineLinks);
    toggleClass('a11y-focus-visible', !!p.focusVisible);
    toggleClass('a11y-reduce-motion', !!p.reduceMotion);
    toggleClass('a11y-dyslexic', !!p.dyslexic);
  }
  function toggleClass(cls, on){
    root.classList.toggle(cls, on);
  }

  // Panel UI dinámico
  function ensurePanel(){
    if (document.getElementById('a11y-panel')) return;
    const panel = document.createElement('div');
    panel.id = 'a11y-panel';
    panel.className = 'fixed bottom-4 right-4 z-50';
    panel.innerHTML = `
      <div class="rounded-lg border border-gray-300 bg-white shadow-md">
        <button id="a11y-toggle" aria-expanded="false" aria-controls="a11y-content" class="flex w-full items-center justify-between px-3 py-2 text-sm font-semibold text-gray-800">
          Accesibilidad
          <span aria-hidden>▾</span>
        </button>
        <div id="a11y-content" class="hidden border-t border-gray-200 p-3 text-sm text-gray-800" role="region" aria-label="Opciones de accesibilidad">
          <label class="flex items-center gap-2 py-1">
            <input type="checkbox" id="a11y-contrast" /> Alto contraste
          </label>
          <label class="flex items-center gap-2 py-1">
            <input type="checkbox" id="a11y-text-lg" /> Texto grande
          </label>
          <label class="flex items-center gap-2 py-1">
            <input type="checkbox" id="a11y-underline-links" /> Subrayar enlaces
          </label>
          <label class="flex items-center gap-2 py-1">
            <input type="checkbox" id="a11y-focus-visible" /> Enfoque siempre visible
          </label>
          <label class="flex items-center gap-2 py-1">
            <input type="checkbox" id="a11y-reduce-motion" /> Reducir animaciones
          </label>
          <label class="flex items-center gap-2 py-1">
            <input type="checkbox" id="a11y-dyslexic" /> Fuente para dislexia
          </label>
        </div>
      </div>`;
    document.body.appendChild(panel);

    const toggleBtn = document.getElementById('a11y-toggle');
    const content = document.getElementById('a11y-content');
    toggleBtn.addEventListener('click', ()=>{
      const open = content.classList.toggle('hidden');
      toggleBtn.setAttribute('aria-expanded', String(!open));
    });

    // Inicializar estados
    const binds = [
      ['contrast','a11y-contrast'],
      ['textLg','a11y-text-lg'],
      ['underlineLinks','a11y-underline-links'],
      ['focusVisible','a11y-focus-visible'],
      ['reduceMotion','a11y-reduce-motion'],
      ['dyslexic','a11y-dyslexic']
    ];
    binds.forEach(([key, id])=>{
      const el = document.getElementById(id.replace('a11y-','a11y-'));
    });

    // Asignar handlers correctamente
    document.getElementById('a11y-contrast').checked = !!prefs.contrast;
    document.getElementById('a11y-text-lg').checked = !!prefs.textLg;
    document.getElementById('a11y-underline-links').checked = !!prefs.underlineLinks;
    document.getElementById('a11y-focus-visible').checked = !!prefs.focusVisible;
    document.getElementById('a11y-reduce-motion').checked = !!prefs.reduceMotion;
    document.getElementById('a11y-dyslexic').checked = !!prefs.dyslexic;

    document.getElementById('a11y-contrast').addEventListener('change', (e)=>{ prefs.contrast = e.target.checked; toggleClass('a11y-contrast', prefs.contrast); savePrefs(prefs); });
    document.getElementById('a11y-text-lg').addEventListener('change', (e)=>{ prefs.textLg = e.target.checked; toggleClass('a11y-text-lg', prefs.textLg); savePrefs(prefs); });
    document.getElementById('a11y-underline-links').addEventListener('change', (e)=>{ prefs.underlineLinks = e.target.checked; toggleClass('a11y-underline-links', prefs.underlineLinks); savePrefs(prefs); });
    document.getElementById('a11y-focus-visible').addEventListener('change', (e)=>{ prefs.focusVisible = e.target.checked; toggleClass('a11y-focus-visible', prefs.focusVisible); savePrefs(prefs); });
    document.getElementById('a11y-reduce-motion').addEventListener('change', (e)=>{ prefs.reduceMotion = e.target.checked; toggleClass('a11y-reduce-motion', prefs.reduceMotion); savePrefs(prefs); });
    document.getElementById('a11y-dyslexic').addEventListener('change', (e)=>{ prefs.dyslexic = e.target.checked; toggleClass('a11y-dyslexic', prefs.dyslexic); savePrefs(prefs); });

    // Atajo Alt+Shift+A para abrir/cerrar panel
    document.addEventListener('keydown', (ev)=>{
      if (ev.altKey && ev.shiftKey && (ev.key === 'A' || ev.key === 'a')) {
        ev.preventDefault();
        const open = content.classList.toggle('hidden');
        toggleBtn.setAttribute('aria-expanded', String(!open));
        if (!open) {
          content.querySelector('input,button,select')?.focus();
        } else {
          toggleBtn.focus();
        }
      }
    });
  }

  // Skip link
  function ensureSkipLink(){
    if (document.getElementById('skip-link')) return;
    const a = document.createElement('a');
    a.id = 'skip-link';
    a.href = '#main-content';
    a.className = 'sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded focus:bg-white focus:px-3 focus:py-2 focus:shadow';
    a.textContent = 'Saltar al contenido';
    document.body.prepend(a);
  }

  document.addEventListener('DOMContentLoaded', ()=>{
    ensureSkipLink();
    ensurePanel();
  });
})();


