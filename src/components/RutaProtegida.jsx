import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// Componente que protege rutas privadas.
// Se usa en App.jsx envolviendo cada página que requiere autenticación:
//   <RutaProtegida><Libreria /></RutaProtegida>
//
// Lógica:
//   1. Si aún se está verificando el token inicial → muestra spinner
//   2. Si no hay usuario autenticado → redirige a /login
//   3. Si hay usuario → renderiza la página solicitada (children)

export default function RutaProtegida({ children }) {
  const { user, loading } = useAuth(); // leemos el estado global de autenticación

  // Mientras AuthContext verifica el token guardado, mostramos un indicador de carga
  // para evitar que la ruta protegida parpadee o redirija incorrectamente
  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60vh' }}>
        <div className="spinner" />
      </div>
    );
  }

  // Si no hay usuario autenticado, redirigimos al login
  // "replace" sustituye la entrada en el historial para que el botón "atrás" no vuelva aquí
  if (!user) return <Navigate to="/login" replace />;

  // Si hay usuario, renderizamos el componente hijo (la página protegida)
  return children;
}
