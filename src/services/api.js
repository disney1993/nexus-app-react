// URL base de la API simulada (mock) creada en la Actividad 1
const URL_BASE = 'https://mock.apidog.com/m1/1255596-1252971-default';

// Genera las cabeceras HTTP, añadiendo el token si existe
function cabecerasAuth(token) {
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

// Función genérica para hacer peticiones y lanzar error si la respuesta no es OK
async function peticion(url, opciones = {}) {
  const respuesta = await fetch(url, opciones);
  const datos = await respuesta.json();
  if (!respuesta.ok) throw datos; // lanza el error de la API para manejarlo en el componente
  return datos;
}

// ── AUTENTICACIÓN ─────────────────────────────────────────────────────────────

// Inicia sesión con email y contraseña, devuelve token y datos del usuario
export const login = (email, password) =>
  peticion(`${URL_BASE}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });

// Cierra la sesión invalidando el token en el servidor
export const logout = (token) =>
  peticion(`${URL_BASE}/auth/logout`, {
    method: 'POST',
    headers: cabecerasAuth(token),
    body: JSON.stringify({ token }),
  });

// Verifica si el token sigue siendo válido y devuelve el usuario autenticado
export const getMe = (token) =>
  peticion(`${URL_BASE}/auth/me`, { headers: cabecerasAuth(token) });

// ── CATEGORÍAS ────────────────────────────────────────────────────────────────

// Devuelve todas las categorías (Informática, Derecho, Revistas, etc.)
export const getCategorias = () =>
  peticion(`${URL_BASE}/categories`);

// Mantenemos el alias en inglés por compatibilidad con los componentes existentes
export const getCategories = getCategorias;

// ── LIBROS ────────────────────────────────────────────────────────────────────

// Devuelve el catálogo de libros con soporte de filtros y paginación
// Parámetros posibles: category, year, min_price, max_price, type, search, page, limit
export const getLibros = (params = {}) => {
  const qs = new URLSearchParams();
  // Solo añade al query string los parámetros que tengan valor
  Object.entries(params).forEach(([clave, valor]) => {
    if (valor !== '' && valor !== undefined) qs.append(clave, valor);
  });
  const cadenaFiltros = qs.toString();
  return peticion(`${URL_BASE}/books${cadenaFiltros ? '?' + cadenaFiltros : ''}`);
};

export const getBooks = getLibros; // alias para compatibilidad

// Devuelve los 10 libros más vendidos de las últimas semanas
export const getMasVendidos = () =>
  peticion(`${URL_BASE}/books/bestsellers`);

export const getBestsellers = getMasVendidos; // alias para compatibilidad

// Devuelve el detalle completo de un libro por su ID
export const getLibroPorId = (id) =>
  peticion(`${URL_BASE}/books/${id}`);

export const getBookById = getLibroPorId; // alias para compatibilidad

// ── COMPRAS ───────────────────────────────────────────────────────────────────

// Devuelve el historial de compras de un usuario (requiere autenticación)
export const getComprasUsuario = (idUsuario, token) =>
  peticion(`${URL_BASE}/users/${idUsuario}/purchases`, { headers: cabecerasAuth(token) });

export const getUserPurchases = getComprasUsuario; // alias para compatibilidad

// Realiza la compra de un libro (requiere autenticación)
export const crearCompra = (idLibro, idUsuario, token) =>
  peticion(`${URL_BASE}/purchases`, {
    method: 'POST',
    headers: cabecerasAuth(token),
    body: JSON.stringify({ book_id: Number(idLibro), user_id: Number(idUsuario) }),
  });

export const createPurchase = crearCompra; // alias para compatibilidad

// ── ESPACIOS DE CO-WORKING ────────────────────────────────────────────────────

// Devuelve todos los espacios con su estado de ocupación
// Parámetros posibles: occupied (true/false), min_capacity
export const getEspacios = (params = {}) => {
  const qs = new URLSearchParams();
  Object.entries(params).forEach(([clave, valor]) => {
    if (valor !== '' && valor !== undefined) qs.append(clave, valor);
  });
  const cadenaFiltros = qs.toString();
  return peticion(`${URL_BASE}/spaces${cadenaFiltros ? '?' + cadenaFiltros : ''}`);
};

export const getSpaces = getEspacios; // alias para compatibilidad

// Devuelve el detalle de un espacio concreto por su ID
export const getEspacioPorId = (id) =>
  peticion(`${URL_BASE}/spaces/${id}`);

export const getSpaceById = getEspacioPorId; // alias para compatibilidad

// ── RESERVAS ──────────────────────────────────────────────────────────────────

// Devuelve las reservas filtrables por usuario, espacio o fecha (requiere autenticación)
export const getReservas = (params = {}, token) => {
  const qs = new URLSearchParams();
  Object.entries(params).forEach(([clave, valor]) => {
    if (valor !== '' && valor !== undefined) qs.append(clave, valor);
  });
  const cadenaFiltros = qs.toString();
  return peticion(`${URL_BASE}/reservations${cadenaFiltros ? '?' + cadenaFiltros : ''}`, {
    headers: cabecerasAuth(token),
  });
};

export const getReservations = getReservas; // alias para compatibilidad

// Crea una nueva reserva para un espacio (requiere autenticación)
export const crearReserva = (datos, token) =>
  peticion(`${URL_BASE}/reservations`, {
    method: 'POST',
    headers: cabecerasAuth(token),
    body: JSON.stringify(datos),
  });

export const createReservation = crearReserva; // alias para compatibilidad

// Cancela una reserva existente por su ID (requiere autenticación)
export const cancelarReserva = (id, token) =>
  peticion(`${URL_BASE}/reservations/${id}`, {
    method: 'DELETE',
    headers: cabecerasAuth(token),
  });

export const deleteReservation = cancelarReserva; // alias para compatibilidad
