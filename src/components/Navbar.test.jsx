import { describe, it, expect, vi } from 'vitest';
import { screen, fireEvent, act } from '@testing-library/react';
import { renderWithRouter } from '../test/utils';
import Navbar from './Navbar';
import { useAuth } from '../context/AuthContext';

vi.mock('../context/AuthContext');

describe('Navbar', () => {
  it('muestra el enlace de iniciar sesión cuando no hay usuario', () => {
    useAuth.mockReturnValue({ user: null, logout: vi.fn() });
    renderWithRouter(<Navbar />);
    expect(screen.getByText('Iniciar sesión')).toBeInTheDocument();
    expect(screen.queryByText('Librería')).not.toBeInTheDocument();
  });

  it('muestra los enlaces protegidos y el nombre del usuario cuando hay sesión', () => {
    useAuth.mockReturnValue({
      user: { name: 'Ana García', avatar: 'avatar.png' },
      logout: vi.fn(),
    });
    renderWithRouter(<Navbar />);
    expect(screen.getByText('Librería')).toBeInTheDocument();
    expect(screen.getByText('Mis Compras')).toBeInTheDocument();
    expect(screen.getByText('Ana García')).toBeInTheDocument();
  });

  it('llama a logout al pulsar "Cerrar sesión"', async () => {
    const logout = vi.fn().mockResolvedValue();
    useAuth.mockReturnValue({ user: { name: 'Ana', avatar: 'a.png' }, logout });
    renderWithRouter(<Navbar />);
    await act(async () => {
      fireEvent.click(screen.getByText('Cerrar sesión'));
    });
    expect(logout).toHaveBeenCalled();
  });
});
