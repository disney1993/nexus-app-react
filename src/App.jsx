import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import RutaProtegida from './components/RutaProtegida';
import Navbar from './components/Navbar';

import Inicio from './pages/Inicio';
import Login from './pages/Login';
import Libreria from './pages/Libreria';
import DetalleLibro from './pages/DetalleLibro';
import MisCompras from './pages/MisCompras';
import CoWorking from './pages/CoWorking';
import DetalleEspacio from './pages/DetalleEspacio';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          {/* Rutas públicas */}
          <Route path="/" element={<Inicio />} />
          <Route path="/login" element={<Login />} />

          {/* Rutas protegidas — requieren autenticación */}
          <Route path="/libreria" element={
            <RutaProtegida>
              <Libreria />
            </RutaProtegida>
          } />
          <Route path="/libreria/:id" element={
            <RutaProtegida>
              <DetalleLibro />
            </RutaProtegida>
          } />
          <Route path="/mis-compras" element={
            <RutaProtegida>
              <MisCompras />
            </RutaProtegida>
          } />
          <Route path="/coworking" element={
            <RutaProtegida>
              <CoWorking />
            </RutaProtegida>
          } />
          <Route path="/coworking/:id" element={
            <RutaProtegida>
              <DetalleEspacio />
            </RutaProtegida>
          } />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
