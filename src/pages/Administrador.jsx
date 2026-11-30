/*
  PÁGINA: Administrador.jsx

  PROYECTO: NutriVida
  TERCERA EVALUACIÓN

  Página privada de NutriVida.

  CONSERVADO:
  - Diseño original del panel.
  - Botón para cerrar sesión.
  - Organismo GestionServicios.
  - Clases CSS originales.

  ACTUALIZADO:
  - Cierre de sesión mediante JWT.
  - Eliminación de la sesión simulada.
*/

// CONSERVADO: permite cambiar de página.
import { useNavigate } from 'react-router-dom'

// CONSERVADO: organismo que contiene el CRUD.
import GestionServicios from '../components/organismos/GestionServicios.jsx'

// NUEVO: importamos la función que elimina
// la sesión JWT del navegador.
import {
  cerrarSesionCliente
} from '../datos/cuentas.js'


function Administrador() {

  // CONSERVADO: función para navegar entre páginas.
  const navigate = useNavigate()


  // ==========================================
  // ACTUALIZADO: FUNCIÓN PARA CERRAR SESIÓN
  // ==========================================

  function cerrarSesion() {

    // ACTUALIZADO:
    // Eliminamos el JWT y los datos de la sesión.
    //
    // Aunque la función se llama cerrarSesionCliente,
    // actualmente permite cerrar cualquier sesión,
    // incluyendo ADMIN y USER.

    cerrarSesionCliente()

    // CONSERVADO: regresamos al Login.
    navigate('/login', { replace: true })
  }


  // ==========================================
  // CONSERVADO: ESTRUCTURA VISUAL
  // ==========================================

  return (

    // Contenedor exclusivo del Panel de Administración.
    <main className="panel-administrador">

      {/* Título principal */}
      <h1>Panel de Administración</h1>

      {/* Botón para cerrar sesión */}
      <button
        type="button"
        className="boton-cerrar-sesion"
        onClick={cerrarSesion}
      >
        Cerrar sesión
      </button>

      {/* Organismo que contiene el CRUD de servicios */}
      <GestionServicios />

    </main>
  )
}

// CONSERVADO: permite importar la página desde App.jsx.
export default Administrador