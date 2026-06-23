import { useCallback, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getBookById, createPurchase } from '../services/api';
import { useApi } from '../hooks/useApi';
import { useAuth } from '../context/AuthContext';
import { useIsMobile } from '../hooks/useMediaQuery';

export default function BookDetail() {
  const { id } = useParams();
  const { user, token } = useAuth();
  const navigate = useNavigate();
  const isMobile = useIsMobile();
  const [buying, setBuying] = useState(false);
  const [buyMsg, setBuyMsg] = useState('');
  const [buyErr, setBuyErr] = useState('');

  const fetcher = useCallback(() => getBookById(id), [id]);
  const { data: book, loading, error } = useApi(fetcher);

  async function handleBuy() {
    setBuying(true);
    setBuyMsg('');
    setBuyErr('');
    try {
      await createPurchase(book.id, user.id, token);
      setBuyMsg('¡Compra realizada con éxito! El libro está en "Mis Compras".');
    } catch (err) {
      setBuyErr(err?.error || 'No se pudo completar la compra.');
    } finally {
      setBuying(false);
    }
  }

  if (loading) return <div style={styles.page}><p style={styles.msg}>Cargando...</p></div>;
  if (error || !book) return <div style={styles.page}><p style={styles.msgErr}>Libro no encontrado.</p></div>;

  return (
    <div style={styles.page}>
      <button style={styles.back} onClick={() => navigate(-1)}>← Volver</button>

      <div style={{ ...styles.container, ...(isMobile ? styles.containerMobile : {}) }}>
        <div style={styles.coverWrap}>
          <img
            src={book.cover_url}
            alt={book.title}
            style={{ ...styles.cover, ...(isMobile ? styles.coverMobile : {}) }}
            onError={(e) => { e.target.src = `https://picsum.photos/seed/book${book.id}/300/420`; }}
          />
        </div>

        <div style={styles.details}>
          <span style={styles.type}>{book.type === 'magazine' ? 'Revista' : 'Libro'}</span>
          <h1 style={styles.title}>{book.title}</h1>
          <p style={styles.author}>por {book.author}</p>

          <div style={styles.rating}>
            {'★'.repeat(Math.round(book.rating))}{'☆'.repeat(5 - Math.round(book.rating))}
            <span style={styles.ratingNum}> {book.rating?.toFixed(1)}</span>
          </div>

          <p style={styles.price}>{book.price?.toFixed(2)} €</p>

          <div style={styles.metaGrid}>
            {book.year && <MetaItem label="Año" value={book.year} />}
            {book.isbn && <MetaItem label="ISBN" value={book.isbn} />}
            {book.category_name && <MetaItem label="Categoría" value={book.category_name} />}
            {book.publisher && <MetaItem label="Editorial" value={book.publisher} />}
            {book.pages && <MetaItem label="Páginas" value={book.pages} />}
            {book.language && <MetaItem label="Idioma" value={book.language} />}
            {book.edition && <MetaItem label="Edición" value={book.edition} />}
            {book.stock !== undefined && <MetaItem label="Stock" value={book.stock > 0 ? `${book.stock} disponibles` : 'Sin stock'} />}
          </div>

          {book.description && (
            <div style={styles.descSection}>
              <h3 style={styles.descTitle}>Descripción</h3>
              <p style={styles.desc}>{book.description}</p>
            </div>
          )}

          {buyMsg && <p style={styles.success}>{buyMsg}</p>}
          {buyErr && <p style={styles.error}>{buyErr}</p>}

          <div style={styles.actions}>
            <button
              style={{ ...styles.buyBtn, ...(book.stock === 0 ? styles.buyBtnDisabled : {}) }}
              onClick={handleBuy}
              disabled={buying || book.stock === 0}
            >
              {buying ? 'Procesando...' : book.stock === 0 ? 'Sin stock' : '🛒 Comprar'}
            </button>
            <button style={styles.moreBtn} onClick={() => navigate('/mis-compras')}>
              Ver mis compras
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function MetaItem({ label, value }) {
  return (
    <div style={metaStyles.item}>
      <span style={metaStyles.label}>{label}</span>
      <span style={metaStyles.value}>{value}</span>
    </div>
  );
}

const metaStyles = {
  item: { display: 'flex', flexDirection: 'column', gap: 2 },
  label: { color: '#888', fontSize: '11px' },
  value: { color: '#333', fontSize: '13px' },
};

const styles = {
  page: { padding: '15px', background: '#f2f2f2', minHeight: '100vh' },
  back: { background: '#eee', border: '1px solid #ccc', color: '#333', padding: '4px 12px', cursor: 'pointer', marginBottom: '15px' },
  container: { display: 'flex', gap: '20px', maxWidth: 900, alignItems: 'flex-start' },
  containerMobile: { flexDirection: 'column', alignItems: 'center' },
  coverWrap: { flexShrink: 0 },
  cover: { width: 220, border: '1px solid #ccc' },
  coverMobile: { width: '60%', maxWidth: 220 },
  details: { flex: 1 },
  type: { background: '#555', color: '#fff', padding: '2px 8px', fontSize: '12px' },
  title: { color: '#111', fontSize: '1.5rem', fontWeight: 'bold', margin: '8px 0 4px', lineHeight: 1.3 },
  author: { color: '#555', fontSize: '14px', margin: '0 0 8px' },
  rating: { color: '#cc8800', fontSize: '1.1rem', marginBottom: '5px' },
  ratingNum: { color: '#666', fontSize: '13px' },
  price: { color: '#cc0000', fontSize: '1.6rem', fontWeight: 'bold', margin: '5px 0 15px' },
  metaGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '15px', background: '#fff', border: '1px solid #ccc', padding: '10px' },
  descSection: { marginBottom: '15px' },
  descTitle: { color: '#333', fontSize: '13px', fontWeight: 'bold', marginBottom: 6 },
  desc: { color: '#444', fontSize: '14px', lineHeight: 1.6 },
  actions: { display: 'flex', gap: '10px', flexWrap: 'wrap' },
  buyBtn: { background: '#0055aa', color: '#fff', border: '1px solid #004499', padding: '8px 20px', fontSize: '14px', fontWeight: 'bold', cursor: 'pointer' },
  buyBtnDisabled: { background: '#aaa', color: '#fff', border: '1px solid #999', padding: '8px 20px', cursor: 'not-allowed' },
  moreBtn: { background: '#fff', border: '1px solid #0055aa', color: '#0055aa', padding: '8px 16px', cursor: 'pointer' },
  success: { color: 'green', background: '#f0fff0', border: '1px solid green', padding: '8px 12px', marginBottom: '10px' },
  error: { color: 'red', background: '#fff0f0', border: '1px solid red', padding: '8px 12px', marginBottom: '10px' },
  msg: { color: '#555', padding: '20px' },
  msgErr: { color: 'red', padding: '20px' },
};
