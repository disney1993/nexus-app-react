import { useCallback } from 'react';
import { Link } from 'react-router-dom';
import { getBestsellers } from '../services/api';
import { useApi } from '../hooks/useApi';
import { useIsMobile } from '../hooks/useMediaQuery';
import TarjetaLibro from '../components/TarjetaLibro';
import { useAuth } from '../context/AuthContext';

export default function Landing() {
  const { user } = useAuth();
  const isMobile = useIsMobile();
  const fetcher = useCallback(() => getBestsellers(), []);
  const { data: bestsellers, loading, error } = useApi(fetcher);

  return (
    <div style={styles.page}>
      {/* Hero */}
      <section style={styles.hero}>
        <div style={styles.heroContent}>
          <h1 style={{ ...styles.heroTitle, ...(isMobile ? { fontSize: '1.8rem' } : {}) }}>Nexus</h1>
          <p style={styles.heroSubtitle}>Librería universitaria · Co-Working · Cafetería · Eventos</p>
          <p style={styles.heroDesc}>
            Tu espacio multifuncional en el campus. Encuentra los mejores libros académicos, reserva
            un espacio de trabajo y disfruta de la comunidad universitaria.
          </p>
          <div style={styles.heroActions}>
            {user ? (
              <>
                <Link to="/libreria" style={styles.btnPrimary}>Ir a la Librería</Link>
                <Link to="/coworking" style={styles.btnSecondary}>Reservar espacio</Link>
              </>
            ) : (
              <Link to="/login" style={styles.btnPrimary}>Iniciar sesión</Link>
            )}
          </div>
        </div>
      </section>

      {/* Bestsellers */}
      <section style={styles.section}>
        <h2 style={styles.sectionTitle}>📚 Top 10 más vendidos</h2>
        <p style={styles.sectionSub}>Los títulos favoritos de la comunidad universitaria</p>

        {loading && <p style={styles.msg}>Cargando bestsellers...</p>}
        {error && <p style={styles.msgErr}>Error al cargar los libros.</p>}

        {bestsellers && (
          <div style={{ ...styles.booksGrid, ...(isMobile ? styles.booksGridMobile : {}) }}>
            {bestsellers.map((book, i) => (
              <div key={book.id} style={{ ...styles.rankWrap, ...(isMobile ? styles.rankWrapMobile : {}) }}>
                <span style={styles.rank}>#{i + 1}</span>
                <TarjetaLibro book={book} fillContainer />
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Services */}
      <section style={styles.servicesSection}>
        <h2 style={styles.sectionTitle}>Nuestros servicios</h2>
        <div style={{ ...styles.servicesGrid, ...(isMobile ? styles.servicesGridMobile : {}) }}>
          {SERVICES.map((s) => (
            <div key={s.title} style={{ ...styles.serviceCard, ...(isMobile ? styles.serviceCardMobile : {}) }}>
              <span style={styles.serviceIcon}>{s.icon}</span>
              <h3 style={styles.serviceTitle}>{s.title}</h3>
              <p style={styles.serviceDesc}>{s.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

const SERVICES = [
  { icon: '📚', title: 'Librería', desc: 'Más de 200 títulos académicos en todas las disciplinas universitarias.' },
  { icon: '💻', title: 'Co-Working', desc: '8 espacios equipados con WiFi, proyector y todo lo necesario para trabajar.' },
  { icon: '☕', title: 'Cafetería', desc: 'Ambiente acogedor con café de especialidad y snacks para recargar energías.' },
  { icon: '🎓', title: 'Eventos', desc: 'Conferencias, talleres y encuentros para la comunidad universitaria.' },
];

const styles = {
  page: { background: '#f2f2f2', minHeight: '100vh' },
  hero: {
    background: '#0055aa',
    padding: '40px 20px',
    textAlign: 'center',
  },
  heroContent: { maxWidth: 700, margin: '0 auto' },
  heroTitle: { color: '#fff', fontSize: '2.5rem', fontWeight: 'bold', margin: '0 0 10px' },
  heroSubtitle: { color: '#cce0ff', fontSize: '14px', marginBottom: '15px' },
  heroDesc: { color: '#ddeeff', fontSize: '15px', lineHeight: 1.6, marginBottom: '20px' },
  heroActions: { display: 'flex', justifyContent: 'center', gap: '10px', flexWrap: 'wrap' },
  btnPrimary: { background: '#fff', color: '#0055aa', padding: '8px 20px', textDecoration: 'none', fontWeight: 'bold', border: '1px solid #fff' },
  btnSecondary: { background: 'transparent', border: '1px solid #fff', color: '#fff', padding: '8px 20px', textDecoration: 'none' },
  section: { padding: '20px', maxWidth: 1200, margin: '0 auto' },
  sectionTitle: { color: '#333', fontSize: '1.4rem', fontWeight: 'bold', marginBottom: '5px' },
  sectionSub: { color: '#666', marginBottom: '15px', fontSize: '14px' },
  msg: { color: '#555', padding: '20px' },
  msgErr: { color: 'red', padding: '20px' },
  booksGrid: { display: 'flex', gap: '12px', flexWrap: 'wrap' },
  booksGridMobile: { gap: '8px' },
  rankWrap: { position: 'relative' },
  rankWrapMobile: { width: 'calc(50% - 4px)' },
  rank: {
    position: 'absolute',
    top: -8,
    left: -8,
    background: '#0055aa',
    color: '#fff',
    width: 22,
    height: 22,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '11px',
    fontWeight: 'bold',
    zIndex: 1,
  },
  servicesSection: { background: '#e8e8e8', padding: '20px', borderTop: '1px solid #ccc' },
  servicesGrid: { display: 'flex', gap: '12px', flexWrap: 'wrap', maxWidth: 900, margin: '10px auto 0' },
  servicesGridMobile: { gap: '8px' },
  serviceCard: { background: '#fff', border: '1px solid #ccc', padding: '15px', textAlign: 'center', width: 190, maxWidth: '100%' },
  serviceCardMobile: { width: 'calc(50% - 4px)' },
  serviceIcon: { fontSize: '2rem' },
  serviceTitle: { color: '#333', fontSize: '14px', fontWeight: 'bold', margin: '8px 0 4px' },
  serviceDesc: { color: '#666', fontSize: '13px', lineHeight: 1.4 },
};
