import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import RutaProtegida from './RutaProtegida';
import { useAuth } from '../context/AuthContext';

vi.mock('../context/AuthContext');

function renderProtegida() {
  return render(
    <MemoryRouter initialEntries={['/privado']}>
      <Routes>
        <Route path="/login" element={<p>Página de login</p>} />
        <Route
          path="/privado"
          element={<RutaProtegida><p>Contenido privado</p></RutaProtegida>}
        />
      </Routes>
    </MemoryRouter>
  );
}

describe('RutaProtegida', () => {
  it('muestra el spinner mientras se verifica la sesión', () => {
    useAuth.mockReturnValue({ user: null, loading: true });
    const { container } = renderProtegida();
    expect(container.querySelector('.spinner')).toBeInTheDocument();
  });

  it('redirige a /login si no hay usuario autenticado', () => {
    useAuth.mockReturnValue({ user: null, loading: false });
    renderProtegida();
    expect(screen.getByText('Página de login')).toBeInTheDocument();
  });

  it('renderiza el contenido si hay usuario autenticado', () => {
    useAuth.mockReturnValue({ user: { id: 1, name: 'Ana' }, loading: false });
    renderProtegida();
    expect(screen.getByText('Contenido privado')).toBeInTheDocument();
  });
});
