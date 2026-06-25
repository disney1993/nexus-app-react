import { useState, useCallback } from 'react';
import { getBooks } from '../services/api';
import { useApi } from '../hooks/useApi';
import { useIsMobile, useIsTablet } from '../hooks/useMediaQuery';
import TarjetaLibro from '../components/TarjetaLibro';
import BarraLateral from '../components/BarraLateral';

const DEFAULT_FILTERS = { category: '', type: '', year: '', max_price: '', search: '' };

export default function Library() {
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [page, setPage] = useState(1);
  const isMobile = useIsMobile();
  const isTablet = useIsTablet();
  const stacked = isMobile || isTablet;

  const fetcher = useCallback(
    () => getBooks({ ...filters, page, limit: 12 }),
    [filters, page]
  );
  const { data, loading, error } = useApi(fetcher, [fetcher]);

  function handleFiltersChange(newFilters) {
    setFilters(newFilters);
    setPage(1);
  }

  const books = data?.data || [];
  const pagination = data?.pagination;

  return (
    <div style={styles.page}>
      <h1 style={styles.title}>Librería Universitaria</h1>

      <div style={{ ...styles.layout, ...(stacked ? styles.layoutStacked : {}) }}>
        <BarraLateral filters={filters} onChange={handleFiltersChange} />

        <main style={styles.main}>
          {loading && <p style={styles.msg}>Cargando libros...</p>}
          {error && <p style={styles.msgErr}>Error al cargar: {error}</p>}

          {!loading && !error && books.length === 0 && (
            <p style={styles.msg}>No se encontraron resultados.</p>
          )}

          <div style={{ ...styles.grid, ...(isMobile ? styles.gridMobile : {}) }}>
            {books.map((book) => <TarjetaLibro key={book.id} book={book} />)}
          </div>

          {pagination && pagination.total_pages > 1 && (
            <div style={styles.pagination}>
              <button
                style={{ ...styles.pageBtn, ...(page === 1 ? styles.pageBtnDisabled : {}) }}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
              >
                ← Anterior
              </button>
              <span style={styles.pageInfo}>
                Página {pagination.page} de {pagination.total_pages} ({pagination.total} resultados)
              </span>
              <button
                style={{ ...styles.pageBtn, ...(page >= pagination.total_pages ? styles.pageBtnDisabled : {}) }}
                onClick={() => setPage((p) => p + 1)}
                disabled={page >= pagination.total_pages}
              >
                Siguiente →
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

const styles = {
  page: { padding: '15px', background: '#f2f2f2', minHeight: '100vh' },
  title: { color: '#333', fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '15px' },
  layout: { display: 'flex', gap: '12px', alignItems: 'flex-start' },
  layoutStacked: { flexDirection: 'column' },
  main: { flex: 1, width: '100%' },
  grid: { display: 'flex', flexWrap: 'wrap', gap: '12px', justifyContent: 'center' },
  gridMobile: { gap: '8px' },
  msg: { color: '#555', padding: '20px 0' },
  msgErr: { color: 'red', padding: '20px 0' },
  pagination: { display: 'flex', alignItems: 'center', gap: '10px', marginTop: '20px' },
  pageBtn: { background: '#0055aa', color: '#fff', border: '1px solid #004499', padding: '5px 14px', cursor: 'pointer' },
  pageBtnDisabled: { background: '#ccc', color: '#888', cursor: 'not-allowed', border: '1px solid #bbb' },
  pageInfo: { color: '#555', fontSize: '13px' },
};
