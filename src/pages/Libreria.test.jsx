import { describe, it, expect, vi } from 'vitest';
import { screen, waitFor } from '@testing-library/react';
import { renderWithRouter } from '../test/utils';
import Libreria from './Libreria';
import { getBooks, getCategories } from '../services/api';

vi.mock('../services/api');

const libro = {
  id: 1, title: 'Física General', author: 'R. Gómez', type: 'book',
  price: 22, rating: 4.1, cover_url: 'f.jpg',
};

describe('Libreria', () => {
  it('muestra los libros devueltos por la API', async () => {
    getCategories.mockResolvedValue([]);
    getBooks.mockResolvedValue({ data: [libro], pagination: { page: 1, total_pages: 1, total: 1 } });
    renderWithRouter(<Libreria />);
    await waitFor(() => expect(screen.getByText('Física General')).toBeInTheDocument());
  });

  it('muestra un mensaje cuando no hay resultados', async () => {
    getCategories.mockResolvedValue([]);
    getBooks.mockResolvedValue({ data: [], pagination: { page: 1, total_pages: 1, total: 0 } });
    renderWithRouter(<Libreria />);
    await waitFor(() => expect(screen.getByText('No se encontraron resultados.')).toBeInTheDocument());
  });

  it('muestra la paginación cuando hay varias páginas', async () => {
    getCategories.mockResolvedValue([]);
    getBooks.mockResolvedValue({ data: [libro], pagination: { page: 1, total_pages: 3, total: 30 } });
    renderWithRouter(<Libreria />);
    await waitFor(() => expect(screen.getByText(/Página 1 de 3/)).toBeInTheDocument());
  });
});
