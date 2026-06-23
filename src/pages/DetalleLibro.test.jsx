import { describe, it, expect, vi } from 'vitest';
import { screen, fireEvent, waitFor } from '@testing-library/react';
import { renderWithRouter } from '../test/utils';
import DetalleLibro from './DetalleLibro';
import { useAuth } from '../context/AuthContext';
import { getBookById, createPurchase } from '../services/api';

vi.mock('../context/AuthContext');
vi.mock('../services/api');

const libro = {
  id: 5, title: 'Álgebra Lineal', author: 'C. Martín', type: 'book',
  price: 28.9, rating: 4.6, year: 2021, stock: 3,
};

function renderDetalle() {
  return renderWithRouter(<DetalleLibro />, { route: '/libreria/5', path: '/libreria/:id' });
}

describe('DetalleLibro', () => {
  it('muestra los datos del libro', async () => {
    useAuth.mockReturnValue({ user: { id: 1 }, token: 'tok' });
    getBookById.mockResolvedValue(libro);
    renderDetalle();
    await waitFor(() => expect(screen.getByText('Álgebra Lineal')).toBeInTheDocument());
    expect(screen.getByText('por C. Martín')).toBeInTheDocument();
    expect(screen.getByText('28.90 €')).toBeInTheDocument();
  });

  it('muestra "Libro no encontrado" si la API falla', async () => {
    useAuth.mockReturnValue({ user: { id: 1 }, token: 'tok' });
    getBookById.mockRejectedValue({ error: 'no existe' });
    renderDetalle();
    await waitFor(() => expect(screen.getByText('Libro no encontrado.')).toBeInTheDocument());
  });

  it('compra el libro al pulsar el botón', async () => {
    useAuth.mockReturnValue({ user: { id: 1 }, token: 'tok' });
    getBookById.mockResolvedValue(libro);
    createPurchase.mockResolvedValue({});
    renderDetalle();

    await waitFor(() => screen.getByText('Álgebra Lineal'));
    fireEvent.click(screen.getByText('🛒 Comprar'));

    await waitFor(() => expect(createPurchase).toHaveBeenCalledWith(5, 1, 'tok'));
    expect(screen.getByText(/Compra realizada con éxito/)).toBeInTheDocument();
  });
});
