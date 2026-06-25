import { useCallback, useState } from 'react';
import { getSpaces } from '../services/api';
import { useApi } from '../hooks/useApi';
import { useIsMobile } from '../hooks/useMediaQuery';
import TarjetaEspacio from '../components/TarjetaEspacio';

// Opciones del filtro de tipo de espacio (value = lo que espera la API, label = lo que ve el usuario)
const OPCIONES_TIPO = [
  { value: '', label: 'Todos' },
  { value: 'sala_privada', label: 'Sala Privada' },
  { value: 'open_space', label: 'Espacio Abierto' },
  { value: 'cabina_individual', label: 'Cabina Individual' },
];

export default function Coworking() {
  const [occupiedFilter, setOccupiedFilter] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [minCapacity, setMinCapacity] = useState('');
  const isMobile = useIsMobile();

  const fetcher = useCallback(() => {
    const params = {};
    if (occupiedFilter !== '') params.occupied = occupiedFilter;
    if (minCapacity) params.min_capacity = minCapacity;
    return getSpaces(params);
  }, [occupiedFilter, minCapacity]);

  const { data: spaces, loading, error } = useApi(fetcher, [fetcher]);

  const filtered = (spaces || []).filter((s) => !typeFilter || s.type === typeFilter);
  const free = filtered.filter((s) => !s.occupied).length;
  const occupied = filtered.filter((s) => s.occupied).length;

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>Co-Working</h1>
          <p style={styles.subtitle}>Planta 1 — Espacios disponibles en Nexus</p>
        </div>
        <div style={styles.stats}>
          <div style={styles.statCard}>
            <span style={styles.statNum}>{free}</span>
            <span style={styles.statLabel}>Libres</span>
          </div>
          <div style={{ ...styles.statCard, borderColor: '#e94560' }}>
            <span style={{ ...styles.statNum, color: '#e94560' }}>{occupied}</span>
            <span style={styles.statLabel}>Ocupados</span>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div style={styles.filters}>
        <div style={styles.filterGroup}>
          <label style={styles.filterLabel}>Estado</label>
          <select style={styles.select} value={occupiedFilter} onChange={(e) => setOccupiedFilter(e.target.value)}>
            <option value="">Todos</option>
            <option value="false">Libres</option>
            <option value="true">Ocupados</option>
          </select>
        </div>
        <div style={styles.filterGroup}>
          <label style={styles.filterLabel}>Tipo</label>
          <select style={styles.select} value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)}>
            {OPCIONES_TIPO.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        </div>
        <div style={styles.filterGroup}>
          <label style={styles.filterLabel}>Capacidad mínima</label>
          <input
            type="number"
            min={1}
            placeholder="ej: 4"
            value={minCapacity}
            onChange={(e) => setMinCapacity(e.target.value)}
            style={styles.inputNum}
          />
        </div>
      </div>

      {loading && <p style={styles.msg}>Cargando espacios...</p>}
      {error && <p style={styles.msgErr}>Error al cargar los espacios.</p>}

      {!loading && !error && filtered.length === 0 && (
        <p style={styles.msg}>No hay espacios con esos criterios.</p>
      )}

      {/* Floor plan grid */}
      <div style={{ ...styles.grid, ...(isMobile ? styles.gridMobile : {}) }}>
        {filtered.map((space) => <TarjetaEspacio key={space.id} space={space} />)}
      </div>

      <p style={styles.legend}>
        <span style={{ ...styles.dot, background: '#4caf50' }} /> Libre &nbsp;
        <span style={{ ...styles.dot, background: '#e94560' }} /> Ocupado — Haz clic en un espacio para ver detalles y reservar
      </p>
    </div>
  );
}

const styles = {
  page: { padding: '15px', background: '#f2f2f2', minHeight: '100vh' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '15px', flexWrap: 'wrap', gap: '10px' },
  title: { color: '#333', fontSize: '1.5rem', fontWeight: 'bold', margin: '0 0 3px' },
  subtitle: { color: '#666', fontSize: '13px', margin: 0 },
  stats: { display: 'flex', gap: '10px' },
  statCard: { background: '#fff', border: '1px solid #ccc', padding: '8px 16px', textAlign: 'center', minWidth: 70 },
  statNum: { display: 'block', color: '#333', fontSize: '1.5rem', fontWeight: 'bold' },
  statLabel: { color: '#666', fontSize: '12px' },
  filters: { display: 'flex', gap: '15px', marginBottom: '15px', flexWrap: 'wrap', background: '#fff', border: '1px solid #ccc', padding: '10px', alignItems: 'flex-end' },
  filterGroup: { display: 'flex', flexDirection: 'column', gap: 3 },
  filterLabel: { color: '#555', fontSize: '12px' },
  select: { border: '1px solid #ccc', padding: '4px 8px', fontSize: '13px' },
  inputNum: { border: '1px solid #ccc', padding: '4px 8px', fontSize: '13px', width: 90 },
  msg: { color: '#555', padding: '20px' },
  msgErr: { color: 'red', padding: '20px' },
  grid: { display: 'flex', flexWrap: 'wrap', gap: '12px' },
  gridMobile: { gap: '8px' },
  legend: { color: '#666', fontSize: '12px', marginTop: '15px' },
  dot: { display: 'inline-block', width: 10, height: 10 },
};
