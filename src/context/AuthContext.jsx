import { createContext, useContext, useState, useEffect } from 'react';
import { login as apiLogin, logout as apiLogout, getMe } from '../services/api';

// Crea el contexto de autenticación. Será accesible desde cualquier componente
// de la app sin necesidad de pasar props manualmente entre niveles.
const AuthContext = createContext(null);
export function AuthProvider({ children }) {
  // usuario autenticado (null si no hay sesión)
  const [user, setUser] = useState(null);

  // token JWT guardado en localStorage para persistir la sesión entre recargas
  const [token, setToken] = useState(() => localStorage.getItem('nexus_token'));

  // mientras se verifica el token inicial, mostramos un spinner (ver RutaProtegida)
  const [loading, setLoading] = useState(true);

  // Al arrancar la aplicación: si hay token guardado, lo verificamos con la API
  useEffect(() => {
    if (!token) {
      setLoading(false); // no hay token → no hay sesión, listo
      return;
    }

    // Llama a GET /auth/me para comprobar si el token sigue siendo válido
    getMe(token)
      .then((data) => {
        if (data.valid) {
          setUser(data.user); // token válido → restauramos la sesión
        } else {
          // token caducado o inválido → limpiamos todo
          setToken(null);
          localStorage.removeItem('nexus_token');
        }
      })
      .catch(() => {
        // error de red u otro error → limpiamos por seguridad
        setToken(null);
        localStorage.removeItem('nexus_token');
      })
      .finally(() => setLoading(false));
  }, []); // [] → solo se ejecuta una vez al montar la app

  // Inicia sesión: llama a la API y guarda el token en localStorage
  async function login(email, password) {
    const data = await apiLogin(email, password);
    setToken(data.token);
    setUser(data.user);
    localStorage.setItem('nexus_token', data.token); // persiste para próximas visitas
    return data;
  }

  // Cierra sesión: invalida el token en el servidor y limpia el estado local
  async function logout() {
    if (token) {
      try { await apiLogout(token); } catch (_) {} // ignoramos errores al cerrar sesión
    }
    setToken(null);
    setUser(null);
    localStorage.removeItem('nexus_token');
  }

  // Exponemos al resto de la app: el usuario, el token, si está cargando,
  // y las funciones login y logout
  return (
    <AuthContext.Provider value={{ user, token, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// Hook personalizado para consumir el contexto de forma cómoda:
// en lugar de escribir useContext(AuthContext) se escribe useAuth()
export function useAuth() {
  return useContext(AuthContext);
}
