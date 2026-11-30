/*
  MOLÉCULA: BotonesAcceso.jsx

  PROYECTO: NutriVida
  TERCERA EVALUACIÓN

  CONSERVADO:
  - Átomo reutilizable Boton.
  - Contenedor y clases CSS originales.
  - Botones de inicio de sesión y registro.

  NUEVO:
  - Comprobación de sesión JWT.
  - Botón para cerrar sesión.
  - Actualización de botones según la sesión.
*/

// CONSERVADO: importamos el átomo Boton.
import Boton from '../atomos/Boton.jsx'

// NUEVO: herramientas de navegación.
import {
  useLocation,
  useNavigate
} from 'react-router-dom'

// NUEVO: funciones de autenticación.
import {
  obtenerUsuarioActual,
  cerrarSesionCliente
} from '../../datos/cuentas.js'


function BotonesAcceso() {

  // NUEVO: permite cambiar de página.
  const navigate = useNavigate()

  // NUEVO: permite actualizar el componente
  // cuando cambia la ruta de navegación.
  useLocation()

  // NUEVO: recuperamos la sesión JWT.
  const usuario = obtenerUsuarioActual()


  // ==========================================
  // NUEVO: CERRAR SESIÓN
  // ==========================================

  function manejarCerrarSesion() {

    // Eliminamos el token JWT del navegador.
    cerrarSesionCliente()

    // Regresamos a la página de inicio.
    navigate('/')
  }


  // ==========================================
  // NUEVO: USUARIO AUTENTICADO
  // ==========================================

  if (usuario) {

    return (
      <div className="acceso">

        {/* Botón para cerrar la sesión */}
        <button
          type="button"
          className="boton-login"
          onClick={manejarCerrarSesion}
        >
          Cerrar sesión
        </button>

      </div>
    )
  }


  // ==========================================
  // CONSERVADO: USUARIO SIN SESIÓN
  // ==========================================

  return (
    <div className="acceso">

      {/* Botón para ingresar a NutriVida */}
      <Boton
        texto="Iniciar sesión"
        enlace="/login"
        clase="boton-login"
      />

      {/* Botón para registrar una cuenta */}
      <Boton
        texto="Registrarse"
        enlace="/registro"
        clase="boton-registro"
      />

    </div>
  )
}

// CONSERVADO: exportamos la molécula.
export default BotonesAcceso