import '@testing-library/jest-dom/vitest';

// jsdom no implementa matchMedia; lo simulamos para que useMediaQuery funcione en los tests
if (!window.matchMedia) {
  window.matchMedia = (query) => ({
    matches: false,
    media: query,
    addEventListener: () => {},
    removeEventListener: () => {},
  });
}
