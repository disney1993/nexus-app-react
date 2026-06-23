import { useCallback, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getSpaceById, createReservation, getReservations } from '../services/api';
import { useApi } from '../hooks/useApi';
import { useAuth } from '../context/AuthContext';

// Traduce los tipos de espacio que vienen de la API al español
const ETIQUETAS_TIPO = {
  sala_privada: 'Sala Privada',
  open_space: 'Espacio Abierto',
  cabina_individual: 'Cabina Individual',
};

// Traduce los estados de reserva que vienen de la API al español
const ETIQUETAS_ESTADO = {
  active: 'Activa',
  upcoming: 'Próxima',
  cancelled: 'Cancelada',
  completed: 'Completada',
};

const AMENITY_ICONS = {
  proyector: '📽️', pizarra: '🖊️', wifi: '📶', aire_acondicionado: '❄️',
  enchufes: '🔌', luz_natural: '☀️', insonorizada: '🔇', monitor_externo: '🖥️',
  sofas: '🛋️', cafeteria_cercana: '☕', catering_disponible: '🍱',
};

export default function SpaceDetail() {
  const { id } = useParams();
  const { user, token } = useAuth();
  const navigate = useNavigate();

  const fetcher = useCallback(() => getSpaceById(id), [id]);
  const { data: space, loading, error } = useApi(fetcher);

  const resFetcher = useCallback(() => getReservations({ space_id: id }, token), [id, token]);
  const { data: reservations } = useApi(resFetcher);

  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [reserving, setReserving] = useState(false);
  const [resMsg, setResMsg] = useState('');
  const [resErr, setResErr] = useState('');

  async function handleReserve(e) {
    e.preventDefault();
    setReserving(true);
    setResMsg('');
    setResErr('');
    try {
      await createReservation(
        { space_id: Number(id), user_id: user.id, start_time: new Date(startTime).toISOString(), end_time: new Date(endTime).toISOString() },
        token
      );
      setResMsg('¡Reserva creada con éxito!');
      setStartTime('');
      setEndTime('');
    } catch (err) {
      setResErr(err?.error || 'No se pudo crear la reserva.');
    } finally {
      setReserving(false);
    }
  }

  if (loading) return <div style={styles.page}><p style={styles.msg}>Cargando espacio...</p></div>;
  if (error || !space) return <div style={styles.page}><p style={styles.msgErr}>Espacio no encontrado.</p></div>;

  const resList = Array.isArray(reservations) ? reservations : [];

  return (
    <div style={styles.page}>
      <button style={styles.back} onClick={() => navigate(-1)}>← Volver</button>

      <div style={styles.container}>
        <div style={styles.left}>
          <img src={space.image_url} alt={space.name} style={styles.image} />

          <div style={styles.statusBox}>
            <span style={{ ...styles.statusDot, background: space.occupied ? '#e94560' : '#4caf50' }} />
            <span style={styles.statusText}>{space.occupied ? 'Ocupado ahora' : 'Disponible'}</span>
          </div>

          {space.occupied && space.occupied_by && (
            <div style={styles.occupiedInfo}>
              <img src={space.occupied_by.user_avatar} alt="" style={styles.avatar} />
              <div>
                <p style={styles.occupiedName}>{space.occupied_by.user_name}</p>
                {space.start_time && (
                  <p style={styles.times}>
                    Desde {new Date(space.start_time).toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })}
                    {space.end_time && ` → Hasta ${new Date(space.end_time).toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })}`}
                  </p>
                )}
              </div>
            </div>
          )}
        </div>

        <div style={styles.right}>
          <span style={styles.typeBadge}>{ETIQUETAS_TIPO[space.type] || space.type}</span>
          <h1 style={styles.name}>{space.name}</h1>
          <p style={styles.capacity}>👥 Capacidad: {space.capacity} persona{space.capacity !== 1 ? 's' : ''}</p>
          <p style={styles.desc}>{space.description}</p>

          <div style={styles.amenitiesSection}>
            <h3 style={styles.amenitiesTitle}>Equipamiento</h3>
            <div style={styles.amenities}>
              {space.amenities?.map((a) => (
                <span key={a} style={styles.amenity}>
                  {AMENITY_ICONS[a] || '✅'} {a.replace(/_/g, ' ')}
                </span>
              ))}
            </div>
          </div>

          {/* Reservation form */}
          <div style={styles.reserveBox}>
            <h3 style={styles.reserveTitle}>Reservar este espacio</h3>
            <form onSubmit={handleReserve} style={styles.form}>
              <div style={styles.formRow}>
                <div style={styles.field}>
                  <label htmlFor="reserva-inicio" style={styles.label}>Inicio</label>
                  <input
                    id="reserva-inicio"
                    type="datetime-local"
                    value={startTime}
                    onChange={(e) => setStartTime(e.target.value)}
                    required
                    style={styles.input}
                  />
                </div>
                <div style={styles.field}>
                  <label htmlFor="reserva-fin" style={styles.label}>Fin</label>
                  <input
                    id="reserva-fin"
                    type="datetime-local"
                    value={endTime}
                    onChange={(e) => setEndTime(e.target.value)}
                    required
                    style={styles.input}
                  />
                </div>
              </div>

              {resMsg && <p style={styles.success}>{resMsg}</p>}
              {resErr && <p style={styles.error}>{resErr}</p>}

              <button type="submit" style={styles.reserveBtn} disabled={reserving}>
                {reserving ? 'Reservando...' : '📅 Confirmar reserva'}
              </button>
            </form>
          </div>

          {/* Existing reservations */}
          {resList.length > 0 && (
            <div style={styles.reservationsSection}>
              <h3 style={styles.reserveTitle}>Reservas activas</h3>
              {resList.filter((r) => r.status !== 'cancelled').map((r) => ( // filtra las reservas canceladas
                <div key={r.id} style={styles.resItem}>
                  <span style={styles.resName}>{r.user_name}</span>
                  <span style={styles.resTimes}>
                    {new Date(r.start_time).toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })}
                    {' → '}
                    {new Date(r.end_time).toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })}
                  </span>
                  <span style={{ ...styles.resStatus, background: r.status === 'active' ? '#cc0000' : '#555' }}>
                    {ETIQUETAS_ESTADO[r.status] || r.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: { padding: '15px', background: '#f2f2f2', minHeight: '100vh' },
  back: { background: '#eee', border: '1px solid #ccc', color: '#333', padding: '4px 12px', cursor: 'pointer', marginBottom: '15px' },
  container: { display: 'flex', gap: '20px', maxWidth: 1000, alignItems: 'flex-start', flexWrap: 'wrap' },
  left: { flex: '1 1 220px', maxWidth: 300 },
  image: { width: '100%', maxWidth: 300, display: 'block', border: '1px solid #ccc' },
  statusBox: { display: 'flex', alignItems: 'center', gap: '8px', marginTop: '10px', background: '#fff', border: '1px solid #ccc', padding: '6px 12px' },
  statusDot: { width: 12, height: 12, borderRadius: '50%', flexShrink: 0 },
  statusText: { color: '#333', fontWeight: 'bold', fontSize: '14px' },
  occupiedInfo: { display: 'flex', gap: '10px', alignItems: 'center', marginTop: '8px', background: '#fff', border: '1px solid #ccc', padding: '8px' },
  avatar: { width: 36, height: 36, borderRadius: '50%', flexShrink: 0 },
  occupiedName: { color: '#333', fontWeight: 'bold', margin: 0, fontSize: '13px' },
  times: { color: '#666', fontSize: '12px', margin: '2px 0 0' },
  right: { flex: 1, minWidth: 260 },
  typeBadge: { background: '#eee', color: '#555', padding: '2px 10px', fontSize: '12px', border: '1px solid #ccc' },
  name: { color: '#222', fontSize: '1.5rem', fontWeight: 'bold', margin: '8px 0 4px' },
  capacity: { color: '#555', fontSize: '13px', margin: '0 0 8px' },
  desc: { color: '#444', fontSize: '14px', lineHeight: 1.5, marginBottom: '15px' },
  amenitiesSection: { marginBottom: '15px' },
  amenitiesTitle: { color: '#333', fontSize: '13px', fontWeight: 'bold', marginBottom: 6 },
  amenities: { display: 'flex', flexWrap: 'wrap', gap: '6px' },
  amenity: { background: '#eee', color: '#444', border: '1px solid #ccc', padding: '3px 10px', fontSize: '12px' },
  reserveBox: { background: '#fff', border: '1px solid #ccc', padding: '15px', marginBottom: '15px' },
  reserveTitle: { color: '#333', fontSize: '14px', fontWeight: 'bold', margin: '0 0 10px' },
  form: {},
  formRow: { display: 'flex', gap: '10px', flexWrap: 'wrap' },
  field: { display: 'flex', flexDirection: 'column', gap: 3, flex: 1, minWidth: 150 },
  label: { color: '#555', fontSize: '12px' },
  input: { border: '1px solid #ccc', padding: '5px 8px', fontSize: '13px' },
  reserveBtn: { background: '#0055aa', color: '#fff', border: '1px solid #004499', padding: '7px 16px', cursor: 'pointer', fontWeight: 'bold', marginTop: '10px', fontSize: '13px' },
  success: { color: 'green', background: '#f0fff0', border: '1px solid green', padding: '6px 10px', margin: '8px 0 0' },
  error: { color: 'red', background: '#fff0f0', border: '1px solid red', padding: '6px 10px', margin: '8px 0 0' },
  reservationsSection: { background: '#fff', border: '1px solid #ccc', padding: '12px' },
  resItem: { display: 'flex', alignItems: 'center', gap: '10px', padding: '5px 0', borderBottom: '1px solid #eee' },
  resName: { color: '#333', fontSize: '13px', flex: 1 },
  resTimes: { color: '#666', fontSize: '12px' },
  resStatus: { padding: '2px 8px', fontSize: '11px', color: '#fff', background: '#555' },
  msg: { color: '#555', padding: '20px' },
  msgErr: { color: 'red', padding: '20px' },
};
