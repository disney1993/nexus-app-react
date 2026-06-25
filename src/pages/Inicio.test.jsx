import { describe, it, expect, vi } from 'vitest';
import { screen, waitFor } from '@testing-library/react';
import { renderWithRouter } from '../test/utils';
import Inicio from './Inicio';
import { useAuth } from '../context/AuthContext';
import { getBestsellers } from '../services/api';

vi.mock('../context/AuthContext');
vi.mock('../services/api');

const libro = {
  id: 1, title: 'Cálculo I', author: 'M. López', type: 'book',
  price: 30, rating: 4.5, cover_url: 'c.jpg',
};

describe('Inicio', () => {
  it('muestra el título de la landing y el CTA de login si no hay usuario', async () => {
    useAuth.mockReturnValue({ user: null });
    getBestsellers.mockResolvedValue([]);
    renderWithRouter(<Inicio />);
    expect(screen.getByText('Nexus')).toBeInTheDocument();
    expect(screen.getByText('Iniciar sesión')).toBeInTheDocument();
    await waitFor(() => expect(getBestsellers).toHaveBeenCalled());
  });

  it('muestra los bestsellers cuando la API responde', async () => {
    useAuth.mockReturnValue({ user: { name: 'Ana' } });
    getBestsellers.mockResolvedValue([libro]);
    renderWithRouter(<Inicio />);
    await waitFor(() => expect(screen.getByText('Cálculo I')).toBeInTheDocument());
    expect(screen.getByText('#1')).toBeInTheDocument();
  });

  it('muestra un mensaje de error si la API falla', async () => {
    useAuth.mockReturnValue({ user: null });
    getBestsellers.mockRejectedValue({ error: 'fallo' });
    renderWithRouter(<Inicio />);
    await waitFor(() => expect(screen.getByText('Error al cargar los libros.')).toBeInTheDocument());
  });
});
