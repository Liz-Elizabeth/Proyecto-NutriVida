/*
  NUTRIVIDA - cuentas.js

  TERCERA EVALUACION

  ACTUALIZADO:
  Reemplazamos la autenticacion simulada
  por una autenticacion real mediante JWT.

  Las cuentas ahora se almacenan en MySQL.

  Spring Boot valida las contrasenas
  utilizando BCrypt.

  React solamente administra la sesion
  y los datos del usuario autenticado.
*/

// NUEVO: importamos las funciones que se
// comunican con nuestro backend.
import {
  registrarUsuario,
  iniciarSesion
} from '../services/authService.js'

// Regiones para guardar la dirección completa en el Cliente.
import { regiones } from './regionesComunas.js'

// NUEVO: clave para guardar la sesion JWT.
const CLAVE_SESION = 'nutrividaAuth'


// ==========================================
// NUEVO: GUARDAR SESION AUTENTICADA
// ==========================================

function guardarSesion(datos) {

  // Eliminamos las sesiones simuladas anteriores.
  localStorage.removeItem('nutrividaSesion')
  localStorage.removeItem('nutrividaClienteActivo')

  // Guardamos los datos entregados por Spring Boot.
  localStorage.setItem(
    CLAVE_SESION,
    JSON.stringify(datos)
  )
}


// ==========================================
// NUEVO: OBTENER USUARIO AUTENTICADO
// ==========================================

export function obtenerUsuarioActual() {

  try {

    const guardado = localStorage.getItem(CLAVE_SESION)

    if (!guardado) {
      return null
    }

    const usuario = JSON.parse(guardado)

    if (!usuario?.token) {
      return null
    }

    // Revisamos la fecha de expiracion del JWT.
    const contenido = usuario.token.split('.')[1]

    const base64 = contenido
      .replace(/-/g, '+')
      .replace(/_/g, '/')

    const payload = JSON.parse(atob(base64))

    // Date.now entrega el tiempo en milisegundos.
    // El JWT utiliza segundos.
    if (!payload.exp || payload.exp * 1000 <= Date.now()) {

      cerrarSesionCliente()

      return null
    }

    return usuario

  } catch (error) {

    cerrarSesionCliente()

    return null
  }
}


// ==========================================
// NUEVO: OBTENER TOKEN JWT
// ==========================================

export function obtenerToken() {

  const usuario = obtenerUsuarioActual()

  return usuario?.token ?? null
}


// ==========================================
// ACTUALIZADO: REGISTRAR UNA CUENTA
// ==========================================

export async function registrarCuenta(datos) {

  try {

    const nombreRegion = datos.regionRegistro !== ''
      ? regiones[Number(datos.regionRegistro)]
      : ''

    const direccionCompleta = [
      datos.direccionRegistro?.trim(),
      datos.comunaRegistro?.trim(),
      nombreRegion
    ].filter(Boolean).join(', ')

    // Adaptamos los campos del formulario
    // a los campos que recibe RegistroRequest.
    await registrarUsuario({

      nombre: datos.nombreRegistro.trim(),

      correo: datos.correoRegistro
        .trim()
        .toLowerCase(),

      password: datos.passwordRegistro,

      run: datos.runRegistro?.trim().toUpperCase(),

      apellidos: datos.apellidoRegistro?.trim(),

      fechaNacimiento: datos.fechaNacimiento || null,

      direccion: direccionCompleta || null

    })

    return {
      correcto: true,
      mensaje: 'REGISTRO VALIDADO CORRECTAMENTE'
    }

  } catch (error) {

    // El backend devuelve 409 si el correo o RUN ya existe.
    if (error.response?.status === 409) {

      return {
        correcto: false,
        mensaje: 'YA EXISTE UNA CUENTA CON ESTE CORREO O RUN'
      }
    }

    return {
      correcto: false,
      mensaje: 'NO FUE POSIBLE REGISTRAR LA CUENTA'
    }
  }
}


// ==========================================
// NUEVO: INICIAR SESION CON CUALQUIER ROL
// ==========================================

export async function iniciarSesionUsuario(correo, password) {

  // Spring Boot comprueba las credenciales.
  const usuario = await iniciarSesion(
    correo.trim().toLowerCase(),
    password
  )

  // Guardamos el token y los datos del usuario.
  guardarSesion(usuario)

  // Retornamos el usuario incluyendo su rol.
  return usuario
}


// ==========================================
// ACTUALIZADO: INICIAR SESION COMO PACIENTE
// ==========================================

// Conservamos esta funcion para mantener
// compatibilidad con los componentes anteriores.

export async function iniciarSesionCliente(correo, password) {

  const usuario = await iniciarSesionUsuario(
    correo,
    password
  )

  if (usuario.rol !== 'USER') {

    cerrarSesionCliente()

    return false
  }

  return true
}


// ==========================================
// ACTUALIZADO: OBTENER PACIENTE ACTUAL
// ==========================================

export function obtenerClienteActual() {

  const usuario = obtenerUsuarioActual()

  if (!usuario || usuario.rol !== 'USER') {
    return null
  }

  return {
    nombre: usuario.nombre,
    correo: usuario.correo,

    // Campos pendientes de incorporar al backend.
    apellidos: '',
    objetivo: ''
  }
}


// ==========================================
// ACTUALIZADO: ACTUALIZAR PERFIL
// ==========================================

export function actualizarClienteActual(datos) {

  // PENDIENTE:
  // Todavia no existe un endpoint para
  // actualizar el perfil del usuario.

  // Evitamos simular que los cambios
  // se guardaron correctamente en MySQL.

  return {
    correcto: false,
    mensaje: 'LA ACTUALIZACION DEL PERFIL AUN NO ESTA DISPONIBLE'
  }
}


// ==========================================
// ACTUALIZADO: CERRAR SESION
// ==========================================

export function cerrarSesionCliente() {

  // Eliminamos la sesion JWT.
  localStorage.removeItem(CLAVE_SESION)

  // Eliminamos las sesiones simuladas antiguas.
  localStorage.removeItem('nutrividaSesion')
  localStorage.removeItem('nutrividaClienteActivo')
}