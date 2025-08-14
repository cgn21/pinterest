import { useEffect, useState } from 'react';
import { listEditorial, searchPhotos, buildAttributionLinks } from './services/unsplash.js';
import './index.css';

const INITIAL_QUERY = ''; // vacío = “Tendencias”

export default function App() {
  const [query, setQuery] = useState(INITIAL_QUERY);
  const [photos, setPhotos] = useState([]);
  const [title, setTitle] = useState('Tendencias');
  const [error, setError] = useState('');

  async function loadInitial() {
    try {
      setError('');
      setTitle('Tendencias');
      const data = await listEditorial();
      setPhotos(data);
    } catch (e) {
      setError(e.message || 'Error');
      setPhotos([]);
    }
  }

  async function doSearch(q) {
    try {
      setError('');
      if (!q.trim()) return loadInitial();
      setTitle(`Resultados para “${q}”`);
      const results = await searchPhotos(q.trim());
      setPhotos(results);
    } catch (e) {
      setError(e.message || 'Error');
      setPhotos([]);
    }
  }

  useEffect(() => {
    loadInitial();
  }, []);

  const submit = (e) => {
    e.preventDefault();
    doSearch(query);
    setQuery(''); // ✅ limpia el input tras buscar
  };

  const reset = () => {
    setQuery('');
    loadInitial(); // ✅ volver al estado inicial al pulsar el “logo”
  };

  return (
    <div className="container">
      {/* Header */}
      <div className="header">
        <div className="header__logo" onClick={reset} title="Volver al inicio">
          <span>📸</span> <span>Clon Proyecto</span>
        </div>

        <form className="search" onSubmit={submit}>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Busca fotos…"
          />
          <button type="submit">Buscar</button>
        </form>
      </div>

      <h1 style={{ marginBottom: 16 }}>{title}</h1>

      {error && <p className="error">⚠️ {error}</p>}
      {!error && photos.length === 0 && (
        <p className="empty">Sin resultados. Prueba otra búsqueda.</p>
      )}

      {/* Masonry */}
      <div className="masonry">
        {photos.map((p) => {
          const links = buildAttributionLinks(p);
          return (
            <article key={p.id} className="card">
              <a href={links.photo} target="_blank" rel="noreferrer">
                <img src={p.urls.small} alt={p.alt_description || 'Foto'} loading="lazy" />
              </a>
              <div className="card__meta">
                <img className="card__avatar" src={p.user.profile_image.small} alt={p.user.name} />
                <a className="card__user" href={links.user} target="_blank" rel="noreferrer">
                  {p.user.name}
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
