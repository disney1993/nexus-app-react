import { describe, it, expect } from 'vitest';
import { screen } from '@testing-library/react';
import { renderWithRouter } from '../test/utils';
import TarjetaEspacio from './TarjetaEspacio';

const freeSpace = {
  id: 1,
  name: 'Sala Turing',
  type: 'sala_privada',
  capacity: 4,
  occupied: false,
  image_url: 'sala.jpg',
};

const occupiedSpace = {
  ...freeSpace,
  id: 2,
  occupied: true,
  end_time: '2026-06-23T15:30:00.000Z',
  occupied_by: { user_name: 'Carlos Ruiz', user_avatar: 'avatar.png' },
};

describe('TarjetaEspacio', () => {
  it('muestra el nombre, tipo y capacidad del espacio', () => {
    renderWithRouter(<TarjetaEspacio space={freeSpace} />);
    expect(screen.getByText('Sala Turing')).toBeInTheDocument();
    expect(screen.getByText('Sala Privada')).toBeInTheDocument();
    expect(screen.getByText('👥 4 personas')).toBeInTheDocument();
  });

  it('muestra "Libre" cuando el espacio no está ocupado', () => {
    renderWithRouter(<TarjetaEspacio space={freeSpace} />);
    expect(screen.getByText('Libre')).toBeInTheDocument();
  });

  it('muestra quién lo ocupa cuando está ocupado', () => {
    renderWithRouter(<TarjetaEspacio space={occupiedSpace} />);
    expect(screen.getByText('Ocupado')).toBeInTheDocument();
    expect(screen.getByText('Carlos Ruiz')).toBeInTheDocument();
  });
});
