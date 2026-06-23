import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useIsMobile } from '../hooks/useMediaQuery';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const isMobile = useIsMobile();
  const [menuOpen, setMenuOpen] = useState(false);

  async function handleLogout() {
    setMenuOpen(false);
    await logout();
    navigate('/login');
  }

  function handleLinkClick() {
    setMenuOpen(false);
  }

  const links = user ? (
    <>
      <Link to="/libreria" style={styles.link} onClick={handleLinkClick}>Librería</Link>
      <Link to="/mis-compras" style={styles.link} onClick={handleLinkClick}>Mis Compras</Link>
      <Link to="/coworking" style={styles.link} onClick={handleLinkClick}>Co-Working</Link>
      <span style={styles.userInfo}>
        <img src={user.avatar} alt={user.name} style={styles.avatar} />
        {user.name}
      </span>
      <button onClick={handleLogout} style={styles.btn}>Cerrar sesión</button>
    </>
  ) : (
    <Link to="/login" style={styles.link} onClick={handleLinkClick}>Iniciar sesión</Link>
  );

  return (
    <nav style={styles.nav}>
      <div style={styles.topRow}>
        <Link to="/" style={styles.brand} onClick={handleLinkClick}>Nexus</Link>
        {isMobile ? (
          <button
            style={styles.burger}
            aria-label="Abrir menú"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        ) : (
          <div style={styles.links}>{links}</div>
        )}
      </div>
      {isMobile && menuOpen && (
        <div style={styles.mobileLinks}>{links}</div>
      )}
    </nav>
  );
}

const styles = {
  nav: {
    background: '#333',
    color: '#fff',
    borderBottom: '2px solid #0055aa',
  },
  topRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '10px 20px',
  },
  brand: {
    color: '#fff',
    fontSize: '1.4rem',
    fontWeight: 'bold',
    textDecoration: 'none',
  },
  links: { display: 'flex', alignItems: 'center', gap: '15px', flexWrap: 'wrap' },
  mobileLinks: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: '12px',
    padding: '0 20px 15px',
  },
  link: { color: '#ddd', textDecoration: 'underline', fontSize: '14px' },
  userInfo: { display: 'flex', alignItems: 'center', gap: '8px', color: '#ddd', fontSize: '14px' },
  avatar: { width: 28, height: 28, borderRadius: '50%' },
  btn: {
    background: '#0055aa',
    color: '#fff',
    border: '1px solid #004499',
    padding: '4px 12px',
    cursor: 'pointer',
    fontSize: '13px',
  },
  burger: {
    background: 'transparent',
    border: '1px solid #555',
    color: '#fff',
    fontSize: '18px',
    padding: '4px 10px',
    cursor: 'pointer',
  },
};
