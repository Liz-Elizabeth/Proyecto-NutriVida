/*
  NUTRIVIDA - api.js

  TERCERA EVALUACIÓN

  CONSERVADO:
  - Conexión centralizada mediante Axios.
  - Dirección del backend.
  - Formato JSON.

  NUEVO:
  - Interceptor de solicitudes.
  - Envío automático del token JWT.
  - Manejo de sesiones rechazadas por el backend.
*/

// CONSERVADO: importamos Axios.
import axios from 'axios'

// NUEVO: importamos las funciones de sesión.
import {
  obtenerToken,
  cerrarSesionCliente
} from '../datos/cuentas.js'


// ==========================================
// CONSERVADO: CONFIGURACIÓN DE AXIOS
// ==========================================

const api = axios.create({

  // Dirección principal de nuestro backend.
  baseURL: 'http://localhost:8082/api',

  // Indicamos que trabajamos con datos JSON.
  headers: {
    'Content-Type': 'application/json'
  }

})


// ==========================================
// NUEVO: INTERCEPTOR DE SOLICITUDES
// ==========================================

// Se ejecuta antes de enviar una solicitud
// al backend.

api.interceptors.request.use(

  (config) => {

    // El registro y el login son públicos.
    // No necesitan un token JWT.
    if (
      config.url === '/auth/login' ||
      config.url === '/auth/registro'
    ) {
      return config
    }

    // Recuperamos el token de la sesión actual.
    const token = obtenerToken()

    // Si existe un token vigente,
    // lo agregamos a la solicitud HTTP.
    if (token) {

      config.headers.Authorization = `Bearer ${token}`

    }

    // Retornamos la solicitud configurada.
    return config

  },

  (error) => {

    // Si ocurre un error, lo devolvemos
    // al componente que realizó la solicitud.
    return Promise.reject(error)

  }

)


// ==========================================
// NUEVO: INTERCEPTOR DE RESPUESTAS
// ==========================================

api.interceptors.response.use(

  (response) => {

    // Si la solicitud fue correcta,
    // devolvemos la respuesta normalmente.
    return response

  },

  (error) => {

    // Comprobamos si el backend rechazó
    // una solicitud que llevaba un token.

    if (
      error.response?.status === 401 &&
      error.config?.headers?.Authorization
    ) {

      // Eliminamos la sesión rechazada.
      cerrarSesionCliente()

      // Enviamos al usuario al Login.
      window.location.href = '/login'

    }

    // Conservamos el error para que pueda
    // ser manejado por el componente.
    return Promise.reject(error)

  }

)


// CONSERVADO: exportamos nuestra conexión.
export default api