import { describe, it, expect, vi } from 'vitest';
import { screen, fireEvent, waitFor } from '@testing-library/react';
import { renderWithRouter } from '../test/utils';
import Login from './Login';
import { useAuth } from '../context/AuthContext';

vi.mock('../context/AuthContext');

describe('Login', () => {
  it('muestra el formulario con los valores de demo precargados', () => {
    useAuth.mockReturnValue({ user: null, login: vi.fn() });
    renderWithRouter(<Login />);
    expect(screen.getByLabelText('Email')).toHaveValue('ana.garcia@universidad.es');
    expect(screen.getByRole('button', { name: 'Entrar' })).toBeInTheDocument();
  });

  it('llama a login con el email y la contraseña al enviar el formulario', async () => {
    const login = vi.fn().mockResolvedValue({});
    useAuth.mockReturnValue({ user: null, login });
    renderWithRouter(<Login />);

    fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'test@test.com' } });
    fireEvent.change(screen.getByLabelText('Contraseña'), { target: { value: 'secreta' } });
    fireEvent.click(screen.getByRole('button', { name: 'Entrar' }));

    await waitFor(() => expect(login).toHaveBeenCalledWith('test@test.com', 'secreta'));
  });

  it('muestra un error si las credenciales son incorrectas', async () => {
    const login = vi.fn().mockRejectedValue({ error: 'Credenciales incorrectas' });
    useAuth.mockReturnValue({ user: null, login });
    renderWithRouter(<Login />);

    fireEvent.click(screen.getByRole('button', { name: 'Entrar' }));

    await waitFor(() => expect(screen.getByText('Credenciales incorrectas')).toBeInTheDocument());
  });
});
