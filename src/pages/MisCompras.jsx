import { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { getUserPurchases } from '../services/api';
import { useApi } from '../hooks/useApi';
import { useAuth } from '../context/AuthContext';

export default function MyPurchases() {
  const { user, token } = useAuth();
  const navigate = useNavigate();

  const fetcher = useCallback(
    () => getUserPurchases(user.id, token),
    [user.id, token]
  );
  const { data: purchases, loading, error } = useApi(fetcher);

  const list = Array.isArray(purchases) ? purchases : (purchases ? [purchases] : []);

  const total = list.reduce((sum, p) => sum + (p.price_paid || 0), 0);

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <h1 style={styles.title}>Mis Compras</h1>
        {list.length > 0 && (
          <div style={styles.summary}>
            <span style={styles.summaryText}>{list.length} título{list.length !== 1 ? 's' : ''}</span>
            <span style={styles.summaryTotal}>Total gastado: {total.toFixed(2)} €</span>
          </div>
        )}
      </div>

      {loading && <p style={styles.msg}>Cargando tus compras...</p>}
      {error && <p style={styles.msgErr}>Error al cargar las compras.</p>}

      {!loading && !error && list.length === 0 && (
        <div style={styles.empty}>
          <p style={styles.emptyTitle}>Aún no tienes ninguna compra</p>
          <button style={styles.shopBtn} onClick={() => navigate('/libreria')}>
            Ir a la librería
          </button>
        </div>
      )}

      <div style={styles.list}>
        {list.map((purchase) => (
          <div key={purchase.id} style={styles.card} onClick={() => navigate(`/libreria/${purchase.book_id}`)}>
            <img
              src={purchase.book_cover}
              alt={purchase.book_title}
              style={styles.cover}
              onError={(e) => { e.target.src = `https://picsum.photos/seed/book${purchase.book_id}/80/110`; }}
            />
            <div style={styles.info}>
              <p style={styles.bookTitle}>{purchase.book_title}</p>
              <p style={styles.bookAuthor}>{purchase.book_author}</p>
              <p style={styles.date}>
                Comprado el {new Date(purchase.purchased_at).toLocaleDateString('es-ES', {
                  day: '2-digit', month: 'long', year: 'numeric'
                })}
              </p>
            </div>
            <div style={styles.priceCol}>
              <span style={styles.price}>{purchase.price_paid?.toFixed(2)} €</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  page: { padding: '15px', background: '#f2f2f2', minHeight: '100vh' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px', flexWrap: 'wrap', gap: '10px' },
  title: { color: '#333', fontSize: '1.5rem', fontWeight: 'bold', margin: 0 },
  summary: { background: '#fff', border: '1px solid #ccc', padding: '8px 16px', display: 'flex', gap: '20px', alignItems: 'center' },
  summaryText: { color: '#555', fontSize: '13px' },
  summaryTotal: { color: '#cc0000', fontWeight: 'bold', fontSize: '15px' },
  msg: { color: '#555', padding: '20px' },
  msgErr: { color: 'red', padding: '20px' },
  empty: { textAlign: 'center', padding: '40px 20px' },
  emptyTitle: { color: '#666', fontSize: '1rem', marginBottom: '15px' },
  shopBtn: { background: '#0055aa', color: '#fff', border: '1px solid #004499', padding: '8px 20px', cursor: 'pointer', fontSize: '14px' },
  list: { display: 'flex', flexDirection: 'column', gap: '8px', maxWidth: 800 },
  card: {
    background: '#fff',
    border: '1px solid #ccc',
    padding: '10px 15px',
    display: 'flex',
    alignItems: 'center',
    gap: '15px',
    cursor: 'pointer',
  },
  cover: { width: 55, height: 78, objectFit: 'cover', flexShrink: 0, border: '1px solid #ddd' },
  info: { flex: 1 },
  bookTitle: { color: '#222', fontWeight: 'bold', fontSize: '14px', margin: '0 0 3px' },
  bookAuthor: { color: '#666', fontSize: '12px', margin: '0 0 4px' },
  date: { color: '#999', fontSize: '11px', margin: 0 },
  priceCol: { flexShrink: 0 },
  price: { color: '#cc0000', fontWeight: 'bold', fontSize: '15px' },
};
