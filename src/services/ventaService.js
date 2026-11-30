// NUEVO - TERCERA EVALUACION.

// Importamos nuestra configuracion de Axios.
// Esta agrega automaticamente el token JWT.
import api from './api.js'

// Funcion para registrar una compra.
export async function registrarCompra(items) {

    // Enviamos los servicios y cantidades
    // seleccionados en el carrito.
    const response = await api.post('/ventas/compra', {
        items: items
    })

    // Retornamos las ventas registradas por Spring Boot.
    return response.data
}