/*
  MOLÉCULA: FormularioLogin.jsx

  PROYECTO: NutriVida
  TERCERA EVALUACIÓN

  CONSERVADO:
  - Diseño visual original.
  - Seis validaciones de validarLogin.js.
  - Campos y botones del formulario.
  - Redirección según el tipo de usuario.

  ACTUALIZADO:
  - Eliminamos las credenciales simuladas.
  - Conectamos el formulario con Spring Boot.
  - Utilizamos autenticación mediante JWT.
  - El backend determina el rol del usuario.
*/

// CONSERVADO: importaciones originales.
import { useState } from 'react'

import { Link, useNavigate } from 'react-router-dom'

import { validarLogin } from '../../validaciones/validarLogin.js'

// ACTUALIZADO:
// Importamos la función que permite iniciar
// sesión con cualquier rol desde el backend.
import {
  iniciarSesionUsuario,
  cerrarSesionCliente
} from '../../datos/cuentas.js'


function FormularioLogin() {

  // CONSERVADO: permite cambiar de página.
  const navigate = useNavigate()

  // CONSERVADO: correo ingresado.
  const [correo, setCorreo] = useState('')

  // CONSERVADO: contraseña ingresada.
  const [password, setPassword] = useState('')

  // CONSERVADO: evita envíos repetidos.
  const [ingresando, setIngresando] = useState(false)

  // Mensaje contextual de error en el formulario.
  const [errorMensaje, setErrorMensaje] = useState('')


  // ==========================================
  // ENVIAR FORMULARIO
  // ==========================================

  async function manejarEnvio(evento) {

    // Evitamos que el navegador recargue la página.
    evento.preventDefault()

    if (ingresando) {
      return
    }

    setErrorMensaje('')


    // ==========================================
    // 1. CONSERVADO: VALIDACIONES ORIGINALES
    // ==========================================

    const error = validarLogin(correo, password)

    if (error !== null) {

      setErrorMensaje(error.mensaje)
      alert(error.mensaje)

      document.getElementById(error.campo)?.focus()

      return
    }

    // Normalizamos el correo.
    const correoNormalizado = correo.trim().toLowerCase()


    // ==========================================
    // 2. NUEVO: AUTENTICACIÓN REAL CON JWT
    // ==========================================

    setIngresando(true)

    try {

      // Enviamos el correo y la contraseña
      // al backend mediante Axios.
      //
      // Spring Boot verifica las credenciales
      // utilizando MySQL y BCrypt.

      const usuario = await iniciarSesionUsuario(
        correoNormalizado,
        password
      )

      // El backend devuelve:
      // usuario.token
      // usuario.nombre
      // usuario.correo
      // usuario.rol


      // ==========================================
      // 3. ACTUALIZADO: ACCESO DEL ADMINISTRADOR
      // ==========================================

      // Ya no utilizamos credenciales escritas
      // directamente en el código de React.

      if (usuario.rol === 'ADMIN') {

        alert('DATOS DE INICIO DE SESIÓN CORRECTOS')

        navigate('/administrador')

        return
      }


      // ==========================================
      // 4. ACTUALIZADO: ACCESO DEL PACIENTE
      // ==========================================

      if (usuario.rol === 'USER') {

        alert('DATOS DE INICIO DE SESIÓN CORRECTOS')

        navigate('/perfil')

        return
      }


      // ==========================================
      // 5. NUEVO: ROL NO HABILITADO
      // ==========================================

      // Si el usuario tiene un rol que todavía
      // no posee una página asignada,
      // cerramos su sesión.

      cerrarSesionCliente()

      alert('EL ROL DEL USUARIO NO ESTÁ HABILITADO')


    } catch (error) {

      // ==========================================
      // 6. NUEVO: MANEJO DE ERRORES DEL BACKEND
      // ==========================================

      console.error(
        'Error al iniciar sesión:',
        error
      )

      // Error 401: credenciales incorrectas.
      if (error.response?.status === 401) {

        setErrorMensaje('CORREO O CONTRASEÑA INCORRECTOS')
        alert('CORREO O CONTRASEÑA INCORRECTOS')

      } else if (error.response?.status === 403) {

        // Error 403: acceso denegado.
        setErrorMensaje('NO TIENES PERMISOS PARA ACCEDER')
        alert('NO TIENES PERMISOS PARA ACCEDER')

      } else {

        // Otros errores, por ejemplo:
        // backend apagado o conexión interrumpida.

        setErrorMensaje('NO FUE POSIBLE INICIAR SESIÓN. INTÉNTALO NUEVAMENTE.')
        alert(
          'NO FUE POSIBLE INICIAR SESIÓN. INTÉNTALO NUEVAMENTE.'
        )
      }

    } finally {

      // CONSERVADO: habilitamos nuevamente el botón.
      setIngresando(false)
    }
  }


  // ==========================================
  // CONSERVADO: ESTRUCTURA VISUAL ORIGINAL
  // ==========================================

  return (
    <div className="formulario-acceso">

      <p className="etiqueta">
        ACCESO DE USUARIO
      </p>

      <h1>Iniciar Sesión</h1>

      <p className="descripcion-formulario">
        Ingresa tu correo electrónico y contraseña.
      </p>

      <form
        id="formularioLogin"
        className="formulario"
        onSubmit={manejarEnvio}
        noValidate
      >

        {/* CORREO */}
        <label htmlFor="correoLogin">
          Correo electrónico
        </label>

        <input
          type="email"
          id="correoLogin"
          autoComplete="email"
          placeholder="ejemplo@correo.cl"
          value={correo}
          onChange={(evento) => {
            setCorreo(evento.target.value)
            setErrorMensaje('')
          }}
        />

        {/* CONTRASEÑA */}
        <label htmlFor="passwordLogin">
          Contraseña
        </label>

        <input
          type="password"
          id="passwordLogin"
          autoComplete="current-password"
          placeholder="Ingresa tu contraseña"
          value={password}
          onChange={(evento) => {
            setPassword(evento.target.value)
            setErrorMensaje('')
          }}
        />

        {errorMensaje !== '' && (
          <p role="alert" style={{ color: '#b42318', fontWeight: 600 }}>
            {errorMensaje}
          </p>
        )}

        {/* BOTÓN INICIAR SESIÓN */}
        <button
          type="submit"
          disabled={ingresando}
        >
          {ingresando
            ? 'Ingresando...'
            : 'Iniciar sesión'}
        </button>

      </form>

      {/* ENLACE A REGISTRO */}
      <p className="enlace-formulario">
        ¿Aún no tienes una cuenta?{' '}
        <Link to="/registro">
          Crear cuenta
        </Link>
      </p>

      {/* VOLVER AL INICIO */}
      <Link to="/" className="volver">
        Volver al inicio
      </Link>

    </div>
  )
}

export default FormularioLogin