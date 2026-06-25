import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useIsMobile } from '../hooks/useMediaQuery';

export default function BookCard({ book, compact = false, fillContainer = false }) {
  const [hovered, setHovered] = useState(false);
  const navigate = useNavigate();
  const isMobile = useIsMobile();
  const mobileStyle = fillContainer ? styles.cardMobileFill : styles.cardMobile;

  return (
    <div
      style={{ ...styles.card, ...(isMobile ? mobileStyle : {}), ...(hovered ? styles.cardHover : {}) }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => navigate(`/libreria/${book.id}`)}
    >
      <div style={styles.imgWrap}>
        <img
          src={book.cover_url}
          alt={book.title}
          style={styles.img}
          onError={(e) => { e.target.src = `https://picsum.photos/seed/book${book.id}/200/280`; }}
        />
        <span style={{ ...styles.typeBadge, background: book.type === 'magazine' ? '#0f3460' : '#e94560' }}>
          {book.type === 'magazine' ? 'Revista' : 'Libro'}
        </span>
      </div>
      <div style={styles.info}>
        <p style={styles.title}>{book.title}</p>
        <p style={styles.author}>{book.author}</p>
        {!compact && (
          <div style={styles.meta}>
            <span style={styles.rating}>★ {book.rating?.toFixed(1)}</span>
            <span style={styles.price}>{book.price?.toFixed(2)} €</span>
          </div>
        )}
        {compact && <span style={styles.price}>{book.price?.toFixed(2)} €</span>}
      </div>
    </div>
  );
}

const styles = {
  card: {
    background: '#fff',
    border: '1px solid #ccc',
    cursor: 'pointer',
    width: 170,
    maxWidth: '100%',
    flexShrink: 0,
  },
  cardMobile: {
    width: 'calc(50% - 4px)',
  },
  cardMobileFill: {
    width: '100%',
  },
  cardHover: {
    border: '1px solid #0055aa',
  },
  imgWrap: { position: 'relative', height: 210, background: '#eee' },
  img: { width: '100%', height: '100%', objectFit: 'cover' },
  typeBadge: {
    position: 'absolute',
    top: 5,
    right: 5,
    color: '#fff',
    fontSize: '11px',
    padding: '2px 6px',
    background: '#555',
  },
  info: { padding: '8px' },
  title: { color: '#222', fontSize: '13px', fontWeight: 'bold', margin: '0 0 3px', lineHeight: 1.3 },
  author: { color: '#666', fontSize: '12px', margin: '0 0 6px' },
  meta: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  rating: { color: '#cc8800', fontSize: '12px' },
  price: { color: '#cc0000', fontWeight: 'bold', fontSize: '13px' },
};
