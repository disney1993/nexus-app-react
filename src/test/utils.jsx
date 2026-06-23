import { render } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';

// Helper compartido: monta un componente dentro de un MemoryRouter,
// opcionalmente con una ruta paramétrica (ej: "/libreria/:id") para los
// componentes que usan useParams.
export function renderWithRouter(ui, { route = '/', path = '/' } = {}) {
  return render(
    <MemoryRouter initialEntries={[route]}>
      <Routes>
        <Route path={path} element={ui} />
      </Routes>
    </MemoryRouter>
  );
}
