/*
  PÁGINA: Carrito.jsx

  CONSERVADO:
  - React Bootstrap.
  - Diseño original.
  - Aumentar y disminuir cantidades.
  - Eliminar servicios.
  - Vaciar carrito.
  - localStorage.

  ACTUALIZADO:
  - Servicios, precios e identificadores de MySQL.

  NUEVO - TERCERA EVALUACION:
  - Confirmar compra.
  - Validar usuario autenticado.
  - Registrar ventas mediante Axios.
  - Vaciar carrito después de una compra exitosa.
*/

import { useEffect, useState } from 'react'

// ACTUALIZADO: agregamos useNavigate.
import { Link, useNavigate } from 'react-router-dom'

// CONSERVADO: React Bootstrap.
import { Container, Row, Col } from 'react-bootstrap'

import 'bootstrap/dist/css/bootstrap-grid.min.css'

// CONSERVADO: obtener servicios desde MySQL.
import { listarServicios } from '../services/servicioService.js'

// NUEVO: registrar compras.
import { registrarCompra } from '../services/ventaService.js'

// NUEVO: obtener usuario autenticado.
import { obtenerUsuarioActual } from '../datos/cuentas.js'

// CONSERVADO: almacenamiento del carrito.
const CLAVE_CARRITO = 'nutrividaCarritoV2'

// CONSERVADO: orden original.
const ordenOriginal = [3, 2, 4, 5, 6, 7]

// CONSERVADO: formato de pesos chilenos.
function formatoPrecio(numero) {

  return new Intl.NumberFormat('es-CL', {
    style: 'currency',
    currency: 'CLP'
  }).format(numero)
}

function Carrito() {

  // NUEVO: permite navegar hacia el login.
  const navigate = useNavigate()

  const [servicios, setServicios] = useState([])

  const [cargando, setCargando] = useState(true)

  const [error, setError] = useState('')

  // NUEVO: controla el proceso de compra.
  const [comprando, setComprando] = useState(false)

  // NUEVO: mensajes de la compra.
  const [mensajeCompra, setMensajeCompra] = useState('')

  const [errorCompra, setErrorCompra] = useState('')

  // CONSERVADO: recuperar carrito guardado.
  const [carrito, setCarrito] = useState(() => {

    try {

      const guardado = localStorage.getItem(
        CLAVE_CARRITO
      )

      if (guardado) {

        const datos = JSON.parse(guardado)

        if (Array.isArray(datos)) {
          return datos
        }
      }

    } catch (error) {

      console.error(
        'No se pudo recuperar el carrito:',
        error
      )
    }

    return []
  })

  // ==========================================
  // CARGAR SERVICIOS DESDE MYSQL
  // ==========================================

  useEffect(() => {

    async function cargarServicios() {

      try {

        const datos = await listarServicios()

        // Solo mostramos servicios activos.
        const activos = datos.filter(
          servicio => servicio.activo === true
        )

        // Conservamos el orden visual original.
        activos.sort((a, b) => {

          const posicionA = ordenOriginal.indexOf(a.id)
          const posicionB = ordenOriginal.indexOf(b.id)

          const ordenA = posicionA === -1
            ? Infinity
            : posicionA

          const ordenB = posicionB === -1
            ? Infinity
            : posicionB

          return ordenA === ordenB
            ? a.id - b.id
            : ordenA - ordenB
        })

        setServicios(activos)

        // Quitamos servicios que ya no están disponibles.
        setCarrito(anterior =>
          anterior.filter(item =>
            activos.some(
              servicio => servicio.id === item.id
            )
          )
        )

      } catch (error) {

        console.error(error)

        setError(
          'No fue posible cargar los servicios.'
        )

      } finally {

        setCargando(false)
      }
    }

    cargarServicios()

  }, [])

  // CONSERVADO: guardar cambios del carrito.
  useEffect(() => {

    localStorage.setItem(
      CLAVE_CARRITO,
      JSON.stringify(carrito)
    )

  }, [carrito])

  // ==========================================
  // AGREGAR SERVICIO
  // ==========================================

  function agregarServicio(id) {

    if (comprando) return

    setMensajeCompra('')
    setErrorCompra('')

    setCarrito(anterior => {

      const existe = anterior.find(
        item => item.id === id
      )

      if (existe) {

        return anterior.map(item =>
          item.id === id
            ? {
                ...item,
                cantidad: item.cantidad + 1
              }
            : item
        )
      }

      return [
        ...anterior,
        {
          id: id,
          cantidad: 1
        }
      ]
    })
  }

  // ==========================================
  // DISMINUIR CANTIDAD
  // ==========================================

  function disminuirCantidad(id) {

    if (comprando) return

    setCarrito(anterior =>
      anterior.map(item => {

        if (item.id === id && item.cantidad > 1) {

          return {
            ...item,
            cantidad: item.cantidad - 1
          }
        }

        return item
      })
    )
  }

  // ==========================================
  // ELIMINAR SERVICIO
  // ==========================================

  function eliminarServicio(id) {

    if (comprando) return

    setCarrito(anterior =>
      anterior.filter(item => item.id !== id)
    )
  }

  // ==========================================
  // VACIAR CARRITO
  // ==========================================

  function vaciarCarrito() {

    if (comprando) return

    setCarrito([])
  }

  // ==========================================
  // NUEVO - TERCERA EVALUACION
  // CONFIRMAR COMPRA
  // ==========================================

  async function confirmarCompra() {

    // Evitamos compras repetidas mientras se procesa.
    if (comprando || carrito.length === 0) {
      return
    }

    setMensajeCompra('')
    setErrorCompra('')

    // Obtenemos el usuario autenticado.
    const usuario = obtenerUsuarioActual()

    // Si no inició sesión, enviamos al login.
    if (!usuario) {

      alert('Debes iniciar sesión para comprar.')

      navigate('/login')

      return
    }

    // Solo los pacientes pueden realizar compras.
    if (usuario.rol !== 'USER') {

      setErrorCompra(
        'Solo los pacientes pueden realizar compras.'
      )

      return
    }

    // Solicitamos confirmación al paciente.
    const confirmado = window.confirm(
      '¿Deseas confirmar la compra?'
    )

    if (!confirmado) {
      return
    }

    setComprando(true)

    try {

      // Transformamos el carrito al formato
      // que necesita CompraRequest.java.
      const items = carrito.map(item => ({
        servicioId: item.id,
        cantidad: item.cantidad
      }))

      // Enviamos la compra a Spring Boot.
      const ventas = await registrarCompra(items)

      // Calculamos el total confirmado por el backend.
      const totalCompra = ventas.reduce(
        (acumulado, venta) =>
          acumulado + Number(venta.total),
        0
      )

      // Mostramos el resultado.
      setMensajeCompra(
        'Compra registrada correctamente. Total: ' +
        formatoPrecio(totalCompra)
      )

      // Vaciamos el carrito únicamente si
      // el backend confirmó la compra.
      setCarrito([])

    } catch (error) {

      console.error(error)

      const estado = error.response?.status

      if (estado === 401) {

        setErrorCompra(
          'Tu sesión ha expirado. Inicia sesión nuevamente.'
        )

      } else if (estado === 403) {

        setErrorCompra(
          'No tienes permiso para realizar esta compra.'
        )

      } else if (estado === 409) {

        setErrorCompra(
          'Tu usuario no tiene un cliente asociado.'
        )

      } else if (estado === 400 || estado === 404) {

        setErrorCompra(
          'Uno de los servicios no está disponible o los datos son inválidos.'
        )

      } else {

        setErrorCompra(
          'No se pudo confirmar el resultado de la compra. Verifica antes de volver a intentarlo.'
        )
      }

    } finally {

      setComprando(false)
    }
  }

  // ==========================================
  // CALCULAR TOTAL
  // ==========================================

  const total = carrito.reduce((acumulado, item) => {

    const servicio = servicios.find(
      servicio => servicio.id === item.id
    )

    if (!servicio) {
      return acumulado
    }

    return acumulado +
      Number(servicio.precio) * item.cantidad

  }, 0)

  const cantidadTotal = carrito.reduce(
    (acumulado, item) => acumulado + item.cantidad,
    0
  )

  // ==========================================
  // CONSERVADO: CONTENIDO VISUAL
  // ==========================================

  return (
    <main className="pagina-carrito">

      <Container>

        <h1>Carrito de servicios</h1>

        <p className="carrito-introduccion">
          Selecciona los servicios nutricionales
          que deseas agregar a tu carrito.
        </p>

        {cargando && (
          <p>Cargando servicios...</p>
        )}

        {error && (
          <p role="alert">{error}</p>
        )}

        {!cargando && !error && (

          <Row>

            {/* COLUMNA DE SERVICIOS */}

            <Col xs={12} lg={7}>

              <section className="carrito-seccion">

                <h2>Servicios disponibles</h2>

                <div className="carrito-servicios">

                  {servicios.length === 0 && (
                    <p>No hay servicios disponibles.</p>
                  )}

                  {servicios.map(servicio => (

                    <article
                      className="carrito-servicio"
                      key={servicio.id}
                    >

                      <div>

                        <h3>{servicio.nombre}</h3>

                        <p>
                          {formatoPrecio(servicio.precio)}
                        </p>

                      </div>

                      <button
                        type="button"
                        disabled={comprando}
                        onClick={() =>
                          agregarServicio(servicio.id)
                        }
                      >
                        Agregar
                      </button>

                    </article>

                  ))}

                </div>

              </section>

            </Col>

            {/* COLUMNA DE RESUMEN */}

            <Col xs={12} lg={5}>

              <section className="carrito-seccion">

                <h2>Mi carrito</h2>

                {/* NUEVO: resultado de la compra */}

                {mensajeCompra && (
                  <p role="status">
                    {mensajeCompra}
                  </p>
                )}

                {errorCompra && (
                  <p role="alert">
                    {errorCompra}
                  </p>
                )}

                {carrito.length === 0 ? (

                  <p>Tu carrito está vacío.</p>

                ) : (

                  <>

                    {carrito.map(item => {

                      const servicio = servicios.find(
                        servicio => servicio.id === item.id
                      )

                      if (!servicio) {
                        return null
                      }

                      return (

                        <article
                          className="carrito-producto"
                          key={item.id}
                        >

                          <h3>{servicio.nombre}</h3>

                          <p>
                            Precio unitario:
                            {' '}
                            {formatoPrecio(servicio.precio)}
                          </p>

                          <div className="carrito-cantidad">

                            <button
                              type="button"
                              onClick={() =>
                                disminuirCantidad(item.id)
                              }
                              disabled={
                                comprando ||
                                item.cantidad === 1
                              }
                            >
                              -
                            </button>

                            <span>{item.cantidad}</span>

                            <button
                              type="button"
                              disabled={comprando}
                              onClick={() =>
                                agregarServicio(item.id)
                              }
                            >
                              +
                            </button>

                          </div>

                          <p>
                            Subtotal:
                            {' '}
                            {formatoPrecio(
                              servicio.precio * item.cantidad
                            )}
                          </p>

                          <button
                            type="button"
                            className="carrito-eliminar"
                            disabled={comprando}
                            onClick={() =>
                              eliminarServicio(item.id)
                            }
                          >
                            Eliminar
                          </button>

                        </article>

                      )
                    })}

                    <div className="carrito-total">

                      <p>
                        Servicios seleccionados:
                        {' '}
                        {cantidadTotal}
                      </p>

                      <h3>
                        Total: {formatoPrecio(total)}
                      </h3>

                      {/* NUEVO: botón confirmar compra */}

                      <button
                        type="button"
                        className="carrito-confirmar"
                        onClick={confirmarCompra}
                        disabled={comprando}
                      >
                        {comprando
                          ? 'Procesando compra...'
                          : 'Confirmar compra'}
                      </button>

                      <button
                        type="button"
                        className="carrito-vaciar"
                        onClick={vaciarCarrito}
                        disabled={comprando}
                      >
                        Vaciar carrito
                      </button>

                    </div>

                  </>
                )}

                <Link
                  to="/servicios"
                  className="carrito-volver"
                >
                  Volver a servicios
                </Link>

              </section>

            </Col>

          </Row>

        )}

      </Container>

    </main>
  )
}

export default Carrito