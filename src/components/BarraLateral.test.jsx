import { describe, it, expect, vi } from 'vitest';
import { screen, fireEvent, waitFor } from '@testing-library/react';
import { renderWithRouter } from '../test/utils';
import BarraLateral from './BarraLateral';
import { getCategories } from '../services/api';

vi.mock('../services/api');

const categorias = [
  { id: 1, slug: 'informatica', name: 'Informática', icon: '💻', book_count: 12 },
  { id: 2, slug: 'derecho', name: 'Derecho', icon: '⚖️', book_count: 8 },
];

// Cada <li> mezcla icono + nombre + contador en nodos de texto distintos,
// por eso buscamos el listitem cuyo contenido incluya el nombre de la categoría.
function findCategoryItem(name) {
  return screen.getAllByRole('listitem').find((li) => li.textContent.includes(name));
}

describe('BarraLateral', () => {
  it('carga y muestra las categorías de la API', async () => {
    getCategories.mockResolvedValue(categorias);
    renderWithRouter(
      <BarraLateral filters={{ category: '' }} onChange={vi.fn()} />
    );
    await waitFor(() => expect(findCategoryItem('Informática')).toBeTruthy());
    expect(findCategoryItem('Derecho')).toBeTruthy();
  });

  it('llama a onChange con la categoría seleccionada', async () => {
    getCategories.mockResolvedValue(categorias);
    const onChange = vi.fn();
    renderWithRouter(<BarraLateral filters={{ category: '' }} onChange={onChange} />);

    await waitFor(() => expect(findCategoryItem('Derecho')).toBeTruthy());
    fireEvent.click(findCategoryItem('Derecho'));

    expect(onChange).toHaveBeenCalledWith({ category: 'derecho' });
  });

  it('limpia los filtros al pulsar "Limpiar filtros"', async () => {
    getCategories.mockResolvedValue(categorias);
    const onChange = vi.fn();
    renderWithRouter(
      <BarraLateral filters={{ category: 'derecho', type: 'book' }} onChange={onChange} />
    );

    await waitFor(() => expect(findCategoryItem('Derecho')).toBeTruthy());
    fireEvent.click(screen.getByText('Limpiar filtros'));

    expect(onChange).toHaveBeenCalledWith({ category: '', type: '', year: '', max_price: '', search: '' });
  });
});
