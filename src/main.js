 // src/main.js
import { getInitialPhotos, searchPhotos } from './services/unsplash.js';
import { renderPhotos, clearGrid } from './ui/grid.js';

const DEFAULT_QUERY = 'wallpapers'; // primera petición por defecto

let initialQuery = DEFAULT_QUERY;
let initialResults = [];
let lastQuery = null;

const els = {
  form: document.getElementById('search-form'),
  input: document.getElementById('search-input'),
  logo: document.getElementById('logo'),
  grid: document.getElementById('results'),
  template: document.getElementById('card-template'),
};

function showMessage(html, cls = 'empty') {
  els.grid.innerHTML = `<p class="${cls}">${html}</p>`;
}

function showError(err) {
  console.error(err);
  const msg = err?.message ? ` ${err.message}` : '';
  showMessage(`No he podido cargar imágenes.${msg}`, 'error');
}

async function boot() {
  try {
    const photos = await getInitialPhotos(DEFAULT_QUERY);
    initialResults = photos;
    lastQuery = DEFAULT_QUERY;
    if (!photos?.length) {
      showMessage('Sin resultados iniciales. Prueba a buscar algo.');
    } else {
      renderPhotos(els.grid, els.template, photos);
    }
  } catch (err) {
    showError(err);
  }
}

els.form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const q = els.input.value.trim();
  if (!q) return;

  try {
    const photos = await searchPhotos(q);
    clearGrid(els.grid);
    if (!photos?.length) {
      showMessage(`No hay resultados para “${q}”.`);
    } else {
      renderPhotos(els.grid, els.template, photos);
    }
    lastQuery = q;
  } catch (err) {
    showError(err);
  } finally {
    // Requisito: limpiar input tras la búsqueda
    els.input.value = '';
    els.input.blur();
  }
});

els.logo.addEventListener('click', (e) => {
  e.preventDefault();
  // Requisito: volver al estado inicial (primera petición)
  clearGrid(els.grid);
  if (!initialResults?.length) {
    showMessage('No hay resultados iniciales cargados.');
  } else {
    renderPhotos(els.grid, els.template, initialResults);
  }
  lastQuery = initialQuery;
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

boot();
