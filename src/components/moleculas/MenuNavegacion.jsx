/*
  MOLÉCULA: MenuNavegacion.jsx

  PROYECTO: NutriVida
  TERCERA EVALUACIÓN

  CONSERVADO:
  - Menú principal de NutriVida.
  - Enlaces originales.
  - Carrito de compras.
  - Clases CSS originales.

  ACTUALIZADO:
  - Acceso al perfil según el rol USER.

  NUEVO:
  - Acceso al panel según el rol ADMIN.
  - Comprobación de sesión JWT.
*/

// CONSERVADO: importamos React.
import React from 'react'

// ACTUALIZADO: herramientas de navegación.
import {
  Link,
  useLocation
} from 'react-router-dom'

// NUEVO: recuperamos el usuario autenticado.
import {
  obtenerUsuarioActual
} from '../../datos/cuentas.js'


function MenuNavegacion() {

  // NUEVO: actualizamos el componente
  // cuando cambia la ruta.
  useLocation()

  // NUEVO: obtenemos el usuario y su rol.
  const usuario = obtenerUsuarioActual()


  return (
    <nav className="menu">

      {/* CONSERVADO: enlaces originales */}

      <Link to="/">Inicio</Link>

      <Link to="/servicios">Servicios</Link>

      <a href="/#nosotros">Nosotros</a>

      <a href="/#especialidades">Especialidades</a>

      <a href="/#profesionales">Profesionales</a>

      <a href="/#contacto">Contacto</a>


      {/* CONSERVADO: carrito de compras */}

      <Link
        to="/carrito"
        aria-label="Ver carrito de compras"
      >
        🛒 Carrito
      </Link>


      {/* ACTUALIZADO: perfil del paciente */}

      {usuario?.rol === 'USER' && (

        <Link to="/perfil">
          Mi perfil
        </Link>

      )}


      {/* NUEVO: panel del administrador */}

      {usuario?.rol === 'ADMIN' && (

        <Link to="/administrador">
          Administrador
        </Link>

      )}

    </nav>
  )
}

// CONSERVADO: exportamos la molécula.
export default MenuNavegacion