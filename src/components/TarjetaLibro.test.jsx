import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { renderWithRouter } from '../test/utils';
import TarjetaLibro from './TarjetaLibro';

const book = {
  id: 7,
  title: 'Estructuras de Datos',
  author: 'J. Pérez',
  type: 'book',
  price: 24.5,
  rating: 4.3,
  cover_url: 'cover.jpg',
};

describe('TarjetaLibro', () => {
  it('muestra título, autor, precio y rating', () => {
    renderWithRouter(<TarjetaLibro book={book} />);
    expect(screen.getByText('Estructuras de Datos')).toBeInTheDocument();
    expect(screen.getByText('J. Pérez')).toBeInTheDocument();
    expect(screen.getByText('24.50 €')).toBeInTheDocument();
    expect(screen.getByText('★ 4.3')).toBeInTheDocument();
  });

  it('muestra la etiqueta "Revista" cuando el tipo es magazine', () => {
    renderWithRouter(<TarjetaLibro book={{ ...book, type: 'magazine' }} />);
    expect(screen.getByText('Revista')).toBeInTheDocument();
  });

  it('oculta el rating en modo compact', () => {
    renderWithRouter(<TarjetaLibro book={book} compact />);
    expect(screen.queryByText('★ 4.3')).not.toBeInTheDocument();
    expect(screen.getByText('24.50 €')).toBeInTheDocument();
  });

  it('navega al detalle del libro al hacer clic', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <Routes>
          <Route path="/" element={<TarjetaLibro book={book} />} />
          <Route path="/libreria/:id" element={<p>Detalle del libro {book.id}</p>} />
        </Routes>
      </MemoryRouter>
    );
    fireEvent.click(screen.getByText('Estructuras de Datos'));
    expect(screen.getByText(`Detalle del libro ${book.id}`)).toBeInTheDocument();
  });
});
