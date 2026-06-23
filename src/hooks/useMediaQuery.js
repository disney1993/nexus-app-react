import { useSyncExternalStore } from 'react';

function subscribe(query, onChange) {
  const mediaQueryList = window.matchMedia(query);
  mediaQueryList.addEventListener('change', onChange);
  return () => mediaQueryList.removeEventListener('change', onChange);
}

// ── CUSTOM HOOK: useMediaQuery ────────────────────────────────────────────────
// Devuelve true/false según si el viewport actual cumple la media query dada,
// y se actualiza en vivo al redimensionar (por eso sirve para probar en las
// DevTools de Chrome cambiando el tamaño de pantalla sin recargar).
// Usa useSyncExternalStore porque matchMedia es una fuente de estado externa
// a React, igual que window.innerWidth o localStorage.
export function useMediaQuery(query) {
  return useSyncExternalStore(
    (onChange) => subscribe(query, onChange),
    () => window.matchMedia(query).matches,
    () => false,
  );
}

// Breakpoints de referencia para los dispositivos elegidos en la Actividad 3:
// Móviles: iPhone SE (375px) / Samsung Galaxy S20 (360px) → tratados como "móvil" (<= 600px)
// Tablets: iPad Mini (768px) / iPad Air (820px) → tratados como "tablet" (601px - 1024px)
export const useIsMobile = () => useMediaQuery('(max-width: 600px)');
export const useIsTablet = () => useMediaQuery('(min-width: 601px) and (max-width: 1024px)');
