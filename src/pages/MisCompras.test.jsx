import { describe, it, expect, vi } from 'vitest';
import { screen, waitFor } from '@testing-library/react';
import { renderWithRouter } from '../test/utils';
import MisCompras from './MisCompras';
import { useAuth } from '../context/AuthContext';
import { getUserPurchases } from '../services/api';

vi.mock('../context/AuthContext');
vi.mock('../services/api');

const compra = {
  id: 1, book_id: 9, book_title: 'Química Orgánica', book_author: 'L. Fernández',
  price_paid: 19.99, purchased_at: '2026-01-10T10:00:00.000Z',
};

describe('MisCompras', () => {
  it('muestra el listado de compras y el total gastado', async () => {
    useAuth.mockReturnValue({ user: { id: 1 }, token: 'tok' });
    getUserPurchases.mockResolvedValue([compra]);
    renderWithRouter(<MisCompras />);
    await waitFor(() => expect(screen.getByText('Química Orgánica')).toBeInTheDocument());
    expect(screen.getByText('Total gastado: 19.99 €')).toBeInTheDocument();
  });

  it('muestra el estado vacío cuando no hay compras', async () => {
    useAuth.mockReturnValue({ user: { id: 1 }, token: 'tok' });
    getUserPurchases.mockResolvedValue([]);
    renderWithRouter(<MisCompras />);
    await waitFor(() => expect(screen.getByText('Aún no tienes ninguna compra')).toBeInTheDocument());
  });
});
