import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useIsMobile } from '../hooks/useMediaQuery';

// Traduce los tipos de espacio que llegan de la API al español para mostrarlos en pantalla
const ETIQUETAS_TIPO = {
  sala_privada: 'Sala Privada',
  open_space: 'Espacio Abierto',
  cabina_individual: 'Cabina Individual',
};

export default function SpaceCard({ space }) {
  const [hovered, setHovered] = useState(false);
  const navigate = useNavigate();
  const isMobile = useIsMobile();

  return (
    <div
      style={{ ...styles.card, ...(isMobile ? styles.cardMobile : {}), ...(hovered ? styles.cardHover : {}), border: space.occupied ? '2px solid #e94560' : '2px solid #4caf50' }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => navigate(`/coworking/${space.id}`)}
    >
      <div style={{ ...styles.imgWrap, ...(isMobile ? styles.imgWrapMobile : {}) }}>
        <img src={space.image_url} alt={space.name} style={styles.img} />
        <span style={{ ...styles.statusBadge, background: space.occupied ? '#e94560' : '#4caf50' }}>
          {space.occupied ? 'Ocupado' : 'Libre'}
        </span>
      </div>
      <div style={styles.info}>
        <p style={styles.name}>{space.name}</p>
        <p style={styles.type}>{ETIQUETAS_TIPO[space.type] || space.type}</p>
        <div style={styles.meta}>
          <span style={styles.capacity}>👥 {space.capacity} personas</span>
        </div>
        {space.occupied && space.occupied_by && (
          <div style={styles.occupiedBy}>
            <img src={space.occupied_by.user_avatar} alt="" style={styles.avatar} />
            <span style={styles.occupiedName}>{space.occupied_by.user_name}</span>
          </div>
        )}
        {space.occupied && space.end_time && (
          <p style={styles.freeAt}>
            Libre a las {new Date(space.end_time).toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })}
          </p>
        )}
      </div>
    </div>
  );
}

const styles = {
  card: {
    background: '#fff',
    cursor: 'pointer',
    width: 250,
    maxWidth: '100%',
  },
  cardMobile: {
    width: 'calc(50% - 4px)',
  },
  cardHover: {
    outline: '2px solid #0055aa',
  },
  imgWrap: { position: 'relative', height: 150 },
  imgWrapMobile: { height: 100 },
  img: { width: '100%', height: '100%', objectFit: 'cover' },
  statusBadge: {
    position: 'absolute',
    top: 6,
    left: 6,
    color: '#fff',
    fontSize: '12px',
    padding: '2px 8px',
  },
  info: { padding: '8px', borderTop: '1px solid #ddd' },
  name: { color: '#222', fontSize: '15px', fontWeight: 'bold', margin: '0 0 3px' },
  type: { color: '#555', fontSize: '12px', margin: '0 0 6px' },
  meta: { display: 'flex', gap: '8px' },
  capacity: { color: '#444', fontSize: '12px' },
  occupiedBy: { display: 'flex', alignItems: 'center', gap: '6px', marginTop: 6 },
  avatar: { width: 22, height: 22, borderRadius: '50%' },
  occupiedName: { color: '#555', fontSize: '12px' },
  freeAt: { color: '#cc0000', fontSize: '12px', margin: '3px 0 0' },
};
