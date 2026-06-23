import { useEffect, useState } from 'react';
import { getCategories } from '../services/api';
import { useIsMobile, useIsTablet } from '../hooks/useMediaQuery';

export default function Sidebar({ filters, onChange }) {
  const [categories, setCategories] = useState([]);
  const isMobile = useIsMobile();
  const isTablet = useIsTablet();
  const collapsible = isMobile || isTablet;
  const [open, setOpen] = useState(false);

  useEffect(() => {
    getCategories().then(setCategories).catch(() => {});
  }, []);

  function set(key, value) {
    onChange({ ...filters, [key]: value });
  }

  if (collapsible && !open) {
    return (
      <button style={styles.toggleBtn} onClick={() => setOpen(true)}>
        ☰ Categorías y filtros
      </button>
    );
  }

  return (
    <aside style={{ ...styles.sidebar, ...(collapsible ? styles.sidebarCollapsible : {}) }}>
      {collapsible && (
        <button style={styles.closeBtn} onClick={() => setOpen(false)}>✕ Cerrar filtros</button>
      )}
      <h3 style={styles.heading}>Categorías</h3>
      <ul style={styles.catList}>
        <li
          style={{ ...styles.catItem, ...(filters.category === '' ? styles.catActive : {}) }}
          onClick={() => set('category', '')}
        >
          Todas
        </li>
        {categories.map((c) => (
          <li
            key={c.id}
            style={{ ...styles.catItem, ...(filters.category === c.slug ? styles.catActive : {}) }}
            onClick={() => set('category', c.slug)}
          >
            {c.icon} {c.name}
            <span style={styles.count}>{c.book_count}</span>
          </li>
        ))}
      </ul>

      <h3 style={{ ...styles.heading, marginTop: '1.5rem' }}>Filtros</h3>

      <label style={styles.label}>Tipo</label>
      <select style={styles.select} value={filters.type || ''} onChange={(e) => set('type', e.target.value)}>
        <option value="">Todos</option>
        <option value="book">Libros</option>
        <option value="magazine">Revistas</option>
      </select>

      <label style={styles.label}>Año de publicación</label>
      <select style={styles.select} value={filters.year || ''} onChange={(e) => set('year', e.target.value)}>
        <option value="">Todos</option>
        {[2024, 2023, 2022, 2021, 2020, 2019, 2015, 2010, 2008, 2000, 1994].map((y) => (
          <option key={y} value={y}>{y}</option>
        ))}
      </select>

      <label style={styles.label}>Precio máximo: {filters.max_price || 100} €</label>
      <input
        type="range"
        min={0}
        max={100}
        step={5}
        value={filters.max_price || 100}
        onChange={(e) => set('max_price', e.target.value)}
        style={styles.range}
      />

      <label style={styles.label}>Buscar</label>
      <input
        type="text"
        placeholder="Título o autor..."
        value={filters.search || ''}
        onChange={(e) => set('search', e.target.value)}
        style={styles.input}
      />

      <button
        style={styles.resetBtn}
        onClick={() => onChange({ category: '', type: '', year: '', max_price: '', search: '' })}
      >
        Limpiar filtros
      </button>
    </aside>
  );
}

const styles = {
  sidebar: {
    width: 210,
    flexShrink: 0,
    background: '#fff',
    border: '1px solid #ccc',
    padding: '12px',
    height: 'fit-content',
  },
  sidebarCollapsible: {
    width: '100%',
    boxSizing: 'border-box',
    marginBottom: '12px',
  },
  toggleBtn: {
    width: '100%',
    background: '#fff',
    border: '1px solid #ccc',
    color: '#333',
    padding: '10px',
    fontSize: '14px',
    cursor: 'pointer',
    marginBottom: '12px',
  },
  closeBtn: {
    width: '100%',
    background: '#eee',
    border: '1px solid #ccc',
    color: '#333',
    padding: '8px',
    fontSize: '13px',
    cursor: 'pointer',
    marginBottom: '10px',
  },
  heading: { color: '#333', fontSize: '14px', fontWeight: 'bold', marginBottom: '8px', borderBottom: '1px solid #ccc', paddingBottom: 4 },
  catList: { listStyle: 'none', padding: 0, margin: 0 },
  catItem: {
    color: '#333',
    fontSize: '13px',
    padding: '5px 6px',
    cursor: 'pointer',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottom: '1px solid #eee',
  },
  catActive: { background: '#0055aa', color: '#fff' },
  count: { background: '#eee', color: '#555', padding: '1px 6px', fontSize: '11px' },
  label: { display: 'block', color: '#555', fontSize: '12px', marginTop: '10px', marginBottom: 3 },
  select: { width: '100%', border: '1px solid #ccc', padding: '4px 6px', fontSize: '13px' },
  range: { width: '100%', marginTop: 3 },
  input: { width: '100%', border: '1px solid #ccc', padding: '4px 6px', fontSize: '13px', boxSizing: 'border-box' },
  resetBtn: { marginTop: '10px', width: '100%', background: '#eee', border: '1px solid #aaa', color: '#333', padding: '5px', cursor: 'pointer', fontSize: '12px' },
};
