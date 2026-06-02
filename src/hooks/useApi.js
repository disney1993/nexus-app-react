import { useState, useEffect } from 'react';

// ── CUSTOM HOOK: useApi ───────────────────────────────────────────────────────
// Parámetros:
//   - funcionApi : función que devuelve una Promise (ej: () => getLibros())
//   - deps       : array de dependencias — el hook se re-ejecuta cuando cambian
//   - inmediato  : si es true, llama a la API nada más montar el componente
//
// Devuelve:
//   - data    : la respuesta de la API (null hasta que llega)
//   - loading : true mientras espera la respuesta
//   - error   : mensaje de error si la petición falla
//   - execute : función para lanzar la petición manualmente (ej: al pulsar botón)
//   - setData : permite modificar los datos desde fuera del hook

export function useApi(funcionApi, deps = [], inmediato = true) {
  // Estado que guarda la respuesta de la API
  const [datos, setDatos] = useState(null);

  // Estado que indica si la petición está en curso
  const [cargando, setCargando] = useState(inmediato);

  // Estado que guarda el mensaje de error si algo falla
  const [error, setError] = useState(null);

  // useEffect lanza la petición automáticamente cuando el componente se monta
  // o cuando cambia alguna dependencia (por ejemplo, cuando cambia un filtro).
  // El array deps viene del componente que usa el hook:
  //   []          → solo se ejecuta una vez al montar el componente
  //   [filtros]   → se re-ejecuta cada vez que cambie "filtros"
  useEffect(() => {
    if (!inmediato) return;

    // Variable para evitar actualizar el estado si el componente se desmontó
    let activo = true;

    // La función async se define DENTRO del effect (regla de React)
    async function cargar() {
      setCargando(true);
      setError(null); // limpia errores anteriores antes de la petición

      try {
        const resultado = await funcionApi();
        if (activo) setDatos(resultado); // solo guarda datos si el componente sigue vivo
      } catch (err) {
        if (activo) setError(err?.error || err?.message || 'Error desconocido');
      } finally {
        if (activo) setCargando(false); // desactiva el spinner siempre al terminar
      }
    }

    cargar();

    // Función de limpieza: se ejecuta cuando el componente se desmonta
    return () => { activo = false; };

    // deps se pasa desde fuera intencionalmente, por eso desactivamos el aviso
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  // Función para lanzar la petición manualmente (por ejemplo, al pulsar un botón de compra)
  async function ejecutar(...args) {
    setCargando(true);
    setError(null);
    try {
      const resultado = await funcionApi(...args);
      setDatos(resultado);
      return resultado;
    } catch (err) {
      setError(err?.error || err?.message || 'Error desconocido');
      throw err;
    } finally {
      setCargando(false);
    }
  }

  return { data: datos, loading: cargando, error, execute: ejecutar, setData: setDatos };
}
