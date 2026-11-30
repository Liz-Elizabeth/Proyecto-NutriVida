/*
  ÁTOMO: BotonAgregarCarrito.jsx

  CONSERVADO:
  - Navegación.
  - Cantidades.
  - localStorage.
  - Diseño del botón.

  ACTUALIZADO:
  - Identificadores reales de MySQL.
  - Nueva clave de almacenamiento.
*/

import { useNavigate } from 'react-router-dom'

// NUEVO: evitamos mezclar los identificadores antiguos
// con los identificadores reales de MySQL.
const CLAVE_CARRITO = 'nutrividaCarritoV2'

function BotonAgregarCarrito({ idServicio }) {

  const navigate = useNavigate()

  function agregarAlCarrito() {

    const guardado = localStorage.getItem(
      CLAVE_CARRITO
    )

    let carrito = []

    if (guardado) {

      try {

        const datos = JSON.parse(guardado)

        if (Array.isArray(datos)) {
          carrito = datos
        }

      } catch (error) {

        console.error(
          'Error al recuperar el carrito:',
          error
        )
      }
    }

    // Buscamos el servicio mediante su ID real.
    const existe = carrito.find(
      item => item.id === idServicio
    )

    if (existe) {

      carrito = carrito.map(item => {

        if (item.id === idServicio) {

          return {
            ...item,
            cantidad: item.cantidad + 1
          }
        }

        return item
      })

    } else {

      carrito = [
        ...carrito,
        {
          id: idServicio,
          cantidad: 1
        }
      ]
    }

    // Guardamos el carrito actualizado.
    localStorage.setItem(
      CLAVE_CARRITO,
      JSON.stringify(carrito)
    )

    // Abrimos la página del carrito.
    navigate('/carrito')
  }

  return (
    <button
      type="button"
      className="boton-agregar-carrito"
      onClick={agregarAlCarrito}
    >
      🛒 Agregar al carrito
    </button>
  )
}

export default BotonAgregarCarrito