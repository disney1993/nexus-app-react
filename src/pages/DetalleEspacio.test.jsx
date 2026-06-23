import { describe, it, expect, vi } from 'vitest';
import { screen, fireEvent, waitFor } from '@testing-library/react';
import { renderWithRouter } from '../test/utils';
import DetalleEspacio from './DetalleEspacio';
import { useAuth } from '../context/AuthContext';
import { getSpaceById, getReservations, createReservation } from '../services/api';

vi.mock('../context/AuthContext');
vi.mock('../services/api');

const espacio = {
  id: 3, name: 'Cabina Norte', type: 'cabina_individual', capacity: 1,
  occupied: false, description: 'Cabina silenciosa', amenities: ['wifi'], image_url: 'c.jpg',
};

function renderDetalle() {
  return renderWithRouter(<DetalleEspacio />, { route: '/coworking/3', path: '/coworking/:id' });
}

describe('DetalleEspacio', () => {
  it('muestra los datos del espacio', async () => {
    useAuth.mockReturnValue({ user: { id: 1 }, token: 'tok' });
    getSpaceById.mockResolvedValue(espacio);
    getReservations.mockResolvedValue([]);
    renderDetalle();
    await waitFor(() => expect(screen.getByText('Cabina Norte')).toBeInTheDocument());
    expect(screen.getByText('Disponible')).toBeInTheDocument();
  });

  it('muestra "Espacio no encontrado" si la API falla', async () => {
    useAuth.mockReturnValue({ user: { id: 1 }, token: 'tok' });
    getSpaceById.mockRejectedValue({ error: 'no existe' });
    getReservations.mockResolvedValue([]);
    renderDetalle();
    await waitFor(() => expect(screen.getByText('Espacio no encontrado.')).toBeInTheDocument());
  });

  it('crea una reserva al enviar el formulario', async () => {
    useAuth.mockReturnValue({ user: { id: 1 }, token: 'tok' });
    getSpaceById.mockResolvedValue(espacio);
    getReservations.mockResolvedValue([]);
    createReservation.mockResolvedValue({});
    renderDetalle();

    await waitFor(() => screen.getByText('Cabina Norte'));
    fireEvent.change(screen.getByLabelText('Inicio'), { target: { value: '2026-07-01T10:00' } });
    fireEvent.change(screen.getByLabelText('Fin'), { target: { value: '2026-07-01T12:00' } });
    fireEvent.click(screen.getByText('📅 Confirmar reserva'));

    await waitFor(() => expect(createReservation).toHaveBeenCalled());
    expect(screen.getByText('¡Reserva creada con éxito!')).toBeInTheDocument();
  });
});
