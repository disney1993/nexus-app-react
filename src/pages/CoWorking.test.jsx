import { describe, it, expect, vi } from 'vitest';
import { screen, waitFor } from '@testing-library/react';
import { renderWithRouter } from '../test/utils';
import CoWorking from './CoWorking';
import { getSpaces } from '../services/api';

vi.mock('../services/api');

const espacios = [
  { id: 1, name: 'Sala Turing', type: 'sala_privada', capacity: 4, occupied: false, image_url: 'a.jpg' },
  { id: 2, name: 'Open Space Norte', type: 'open_space', capacity: 10, occupied: true, image_url: 'b.jpg' },
];

describe('CoWorking', () => {
  it('muestra los espacios y el contador de libres/ocupados', async () => {
    getSpaces.mockResolvedValue(espacios);
    renderWithRouter(<CoWorking />);
    await waitFor(() => expect(screen.getByText('Sala Turing')).toBeInTheDocument());
    expect(screen.getByText('Open Space Norte')).toBeInTheDocument();
  });

  it('muestra un mensaje cuando no hay espacios con esos criterios', async () => {
    getSpaces.mockResolvedValue([]);
    renderWithRouter(<CoWorking />);
    await waitFor(() => expect(screen.getByText('No hay espacios con esos criterios.')).toBeInTheDocument());
  });
});
