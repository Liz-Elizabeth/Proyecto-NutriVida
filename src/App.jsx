/*
  NUTRIVIDA - App.jsx

  TERCERA EVALUACIÓN

  Contiene todas las rutas del proyecto.

  CONSERVADO:
  - Arquitectura original.
  - Todas las páginas existentes.
  - Header y Footer.
  - Rutas de navegación.

  ACTUALIZADO:
  - Protección de rutas mediante sesión JWT.
  - Acceso según el rol del usuario.
*/

// CONSERVADO: CSS principal.
import './App.css'

// CONSERVADO: React Router.
import { Routes, Route } from 'react-router-dom'

// CONSERVADO: componentes compartidos.
import Header from './components/organismos/Header.jsx'
import Footer from './components/organismos/Footer.jsx'

// CONSERVADO: páginas originales.
import Inicio from './pages/Inicio.jsx'
import Servicios from './pages/Servicios.jsx'
import Servicio from './pages/Servicio.jsx'
import Login from './pages/Login.jsx'
import Registro from './pages/Registro.jsx'
import Administrador from './pages/Administrador.jsx'
import Carrito from './pages/Carrito.jsx'
import Perfil from './pages/Perfil.jsx'
import NoEncontrada from './pages/NoEncontrada.jsx'

// CONSERVADO: importación de RutaProtegida.
// Ahora este componente comprueba el JWT y el rol.
import RutaProtegida from './RutaProtegida.jsx'

function App() {

  return (
    <>

      {/* CONSERVADO: encabezado de NutriVida */}
      <Header />

      {/* Rutas de navegación */}
      <Routes>

        {/* CONSERVADO: Inicio */}
        <Route
          path="/"
          element={<Inicio />}
        />

        {/* CONSERVADO: Servicios */}
        <Route
          path="/servicios"
          element={<Servicios />}
        />

        {/* CONSERVADO: Detalle de servicios */}
        <Route
          path="/servicio"
          element={<Servicio />}
        />

        {/* CONSERVADO: Inicio de sesión */}
        <Route
          path="/login"
          element={<Login />}
        />

        {/* CONSERVADO: Registro */}
        <Route
          path="/registro"
          element={<Registro />}
        />

        {/* CONSERVADO: Carrito */}
        <Route
          path="/carrito"
          element={<Carrito />}
        />

        {/* NUEVO: protección del perfil del paciente */}
        {/* Solamente permite ingresar al rol USER */}
        <Route
          path="/perfil"
          element={
            <RutaProtegida rolPermitido="USER">
              <Perfil />
            </RutaProtegida>
          }
        />

        {/* ACTUALIZADO: Administrador protegido */}
        {/* Solamente permite ingresar al rol ADMIN */}
        <Route
          path="/administrador"
          element={
            <RutaProtegida rolPermitido="ADMIN">
              <Administrador />
            </RutaProtegida>
          }
        />

        {/* CONSERVADO: página para rutas desconocidas */}
        <Route
          path="*"
          element={<NoEncontrada />}
        />

      </Routes>

      {/* CONSERVADO: pie de página de NutriVida */}
      <Footer />

    </>
  )
}

export default App