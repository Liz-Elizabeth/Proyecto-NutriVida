/*
  SERVICIO: authService.js

  PROYECTO: NutriVida
  TERCERA EVALUACION

  NUEVO:
  Este archivo permite conectar los formularios
  de registro e inicio de sesion de React
  con nuestro backend de Spring Boot.

  Utilizamos Axios para enviar las solicitudes HTTP.

  El backend se encarga de:
  - Registrar usuarios en MySQL.
  - Proteger las contrasenas con BCrypt.
  - Validar las credenciales.
  - Generar el token JWT.
  - Identificar el rol del usuario.
*/

// NUEVO: importamos nuestra conexion centralizada
// con el backend mediante Axios.
import api from './api'


// ==========================================
// REGISTRAR UN NUEVO USUARIO
// ==========================================

export async function registrarUsuario(datos) {

  /*
    Enviamos una solicitud POST al endpoint:

    http://localhost:8082/api/auth/registro

    El objeto enviado debe coincidir con
    RegistroRequest.java de nuestro backend.
  */

  const response = await api.post('/auth/registro', {

    nombre: datos.nombre,
    correo: datos.correo,
    password: datos.password,
    // Datos opcionales para crear el Cliente asociado y permitir compras.
    run: datos.run,
    apellidos: datos.apellidos,
    fechaNacimiento: datos.fechaNacimiento,
    direccion: datos.direccion

  })

  /*
    El backend retorna los datos definidos
    en AuthResponse.java:

    - token
    - nombre
    - correo
    - rol
  */

  return response.data

}


// ==========================================
// INICIAR SESION
// ==========================================

export async function iniciarSesion(correo, password) {

  /*
    Enviamos una solicitud POST al endpoint:

    http://localhost:8082/api/auth/login

    Los datos coinciden con LoginRequest.java.
  */

  const response = await api.post('/auth/login', {

    correo: correo,
    password: password

  })

  /*
    Si las credenciales son correctas,
    Spring Boot devuelve el token JWT
    junto con los datos del usuario.

    Si son incorrectas, devuelve un error 401.
  */

  return response.data

}