import { useState } from 'react';
import { useNavigate, Navigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('ana.garcia@universidad.es');
  const [password, setPassword] = useState('password123');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (user) return <Navigate to="/" replace />;

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
      navigate('/');
    } catch (err) {
      setError(err?.error || 'Credenciales incorrectas');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <Link to="/" style={styles.brand}>Nexus</Link>
        <h2 style={styles.title}>Iniciar sesión</h2>
        <p style={styles.hint}>Demo: ana.garcia@universidad.es / password123</p>

        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.field}>
            <label htmlFor="login-email" style={styles.label}>Email</label>
            <input
              id="login-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={styles.input}
              required
              autoComplete="email"
            />
          </div>
          <div style={styles.field}>
            <label htmlFor="login-password" style={styles.label}>Contraseña</label>
            <input
              id="login-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={styles.input}
              required
              autoComplete="current-password"
            />
          </div>

          {error && <p style={styles.error}>{error}</p>}

          <button type="submit" style={styles.btn} disabled={loading}>
            {loading ? 'Entrando...' : 'Entrar'}
          </button>
        </form>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: '100vh',
    background: '#f2f2f2',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '15px',
    boxSizing: 'border-box',
  },
  card: {
    background: '#fff',
    border: '1px solid #ccc',
    padding: '30px',
    width: 360,
    maxWidth: '100%',
    boxSizing: 'border-box',
    textAlign: 'center',
  },
  brand: { color: '#0055aa', fontSize: '1.8rem', fontWeight: 'bold', textDecoration: 'none' },
  title: { color: '#333', fontSize: '1.2rem', margin: '10px 0 5px' },
  hint: { color: '#888', fontSize: '12px', marginBottom: '20px' },
  form: { textAlign: 'left' },
  field: { marginBottom: '12px' },
  label: { display: 'block', color: '#444', fontSize: '13px', marginBottom: 4 },
  input: {
    width: '100%',
    border: '1px solid #ccc',
    padding: '6px 8px',
    color: '#333',
    fontSize: '14px',
    boxSizing: 'border-box',
  },
  error: { color: 'red', fontSize: '13px', textAlign: 'center', marginBottom: '10px' },
  btn: {
    width: '100%',
    background: '#0055aa',
    color: '#fff',
    border: '1px solid #004499',
    padding: '8px',
    fontSize: '14px',
    fontWeight: 'bold',
    cursor: 'pointer',
    marginTop: '5px',
  },
};
