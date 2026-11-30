/*
  NUTRIVIDA - servicioService.js

  TERCERA EVALUACIÓN

  Servicio encargado de comunicar React
  con el controlador ServicioController.java.

  CONSERVADO:
  - Listar servicios.
  - Buscar un servicio por ID.
  - Interpretar respuestas HATEOAS.

  NUEVO:
  - Crear servicios.
  - Actualizar servicios.
  - Eliminar servicios.

  Axios enviará automáticamente el JWT
  mediante el interceptor de api.js.
*/

// CONSERVADO: conexión centralizada con el backend.
import api from './api'


// ==========================================
// R - CONSERVADO: LISTAR SERVICIOS
// ==========================================

export async function listarServicios() {

  // Solicitud GET al backend.
  const response = await api.get('/servicios')

  // Recuperamos la lista desde la estructura
  // HATEOAS que devuelve Spring Boot.
  return response.data._embedded?.servicioList ?? []
}


// ==========================================
// R - CONSERVADO: BUSCAR SERVICIO POR ID
// ==========================================

export async function buscarServicioPorId(id) {

  // Enviamos el ID del servicio solicitado.
  const response = await api.get(`/servicios/${id}`)

  // Retornamos el servicio encontrado.
  return response.data
}


// ==========================================
// C - NUEVO: CREAR UN SERVICIO
// ==========================================

export async function crearServicio(datos) {

  // Enviamos los datos del nuevo servicio
  // mediante una solicitud POST.
  //
  // Spring Boot guarda el servicio en MySQL.

  const response = await api.post(
    '/servicios',
    datos
  )

  // Retornamos el servicio creado por el backend.
  return response.data
}


// ==========================================
// U - NUEVO: ACTUALIZAR UN SERVICIO
// ==========================================

export async function actualizarServicio(id, datos) {

  // Enviamos el ID y los datos modificados
  // mediante una solicitud PUT.

  const response = await api.put(
    `/servicios/${id}`,
    datos
  )

  // Retornamos el servicio actualizado.
  return response.data
}


// ==========================================
// D - NUEVO: ELIMINAR UN SERVICIO
// ==========================================

export async function eliminarServicio(id) {

  // Enviamos el ID del servicio que queremos
  // eliminar mediante una solicitud DELETE.

  await api.delete(`/servicios/${id}`)

}