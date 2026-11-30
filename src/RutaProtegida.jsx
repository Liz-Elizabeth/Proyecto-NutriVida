/*
  NUTRIVIDA - RutaProtegida.jsx

  TERCERA EVALUACIÓN

  CONSERVADO:
  - Protección de páginas privadas.
  - Redirección al inicio de sesión.

  ACTUALIZADO:
  - Eliminamos la sesión simulada.
  - Comprobamos la sesión JWT.
  - Comprobamos el rol del usuario.
*/

// CONSERVADO: permite redirigir a otra página.
import { Navigate } from 'react-router-dom'

// NUEVO: recuperamos el usuario autenticado.
import { obtenerUsuarioActual } from './datos/cuentas.js'


// ACTUALIZADO:
// children representa la página que queremos proteger.
// rolPermitido indica qué rol puede ingresar.
//
// Por defecto, protegemos la página para ADMIN.

function RutaProtegida({
  children,
  rolPermitido = 'ADMIN'
}) {

  // NUEVO: obtenemos el usuario de la sesión JWT.
  const usuario = obtenerUsuarioActual()


  // ==========================================
  // 1. COMPROBAR SESIÓN
  // ==========================================

  // Si no existe una sesión o el token venció,
  // enviamos al usuario al Login.

  if (!usuario) {
    return <Navigate to="/login" replace />
  }


  // ==========================================
  // 2. NUEVO: COMPROBAR ROL
  // ==========================================

  // Si el usuario no tiene el rol permitido,
  // impedimos que ingrese a la página.

  if (usuario.rol !== rolPermitido) {
    return <Navigate to="/" replace />
  }


  // ==========================================
  // 3. CONSERVADO: MOSTRAR PÁGINA
  // ==========================================

  // Si tiene una sesión y el rol correspondiente,
  // mostramos la página solicitada.

  return children
}

export default RutaProtegida