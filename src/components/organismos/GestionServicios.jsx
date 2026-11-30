/*
  ORGANISMO: GestionServicios.jsx

  PROYECTO: NutriVida
  TERCERA EVALUACIÓN

  CONSERVADO:
  - Formulario de creación.
  - Lista de servicios.
  - Formulario de edición.
  - Botones de editar y eliminar.
  - Arquitectura Atomic Design.

  ACTUALIZADO:
  - CRUD conectado a Spring Boot y MySQL.
  - Los identificadores son generados por MySQL.
  - useState mantiene los datos en pantalla,
    pero ya no es nuestro almacenamiento principal.

  NUEVO:
  - Solicitudes HTTP mediante Axios.
  - Carga inicial mediante useEffect.
  - Descripción del servicio.
  - URL de la imagen.
  - Estado activo o inactivo.
  - Manejo de errores.
  - Confirmación antes de eliminar.
*/

// ACTUALIZADO: agregamos useEffect.
import { useState, useEffect } from 'react'

// NUEVO: importamos las operaciones del backend.
import {
  listarServicios,
  buscarServicioPorId,
  crearServicio,
  actualizarServicio,
  eliminarServicio as eliminarServicioAPI
} from '../../services/servicioService.js'

// NUEVO: importamos las imágenes originales.
import imagenIntegral from '../../assets/img/plan-integral-mensual.jpg'
import imagenConsulta from '../../assets/img/consulta-nutricional.jpg'
import imagenPeso from '../../assets/img/habitos-saludables.png'
import imagenDeportiva from '../../assets/img/plan-nutricion-deportiva.png'
import imagenVegetariano from '../../assets/img/plan-vegetariano-vegano.png'
import imagenSeguimiento from '../../assets/img/pack-seguimiento.png'

// NUEVO: relacionamos los ID de MySQL
// con las imágenes originales de NutriVida.
const imagenesServicios = {
  2: imagenConsulta,
  3: imagenIntegral,
  4: imagenPeso,
  5: imagenDeportiva,
  6: imagenVegetariano,
  7: imagenSeguimiento
}

// NUEVO: obtenemos la imagen correspondiente.
function obtenerImagenServicio(servicio) {

  const ruta = servicio.imagenUrl?.trim()

  // Si el administrador indicó una URL personalizada,
  // utilizamos esa dirección.
  if (
    ruta &&
    ruta !== 'consulta-inicial.jpg' &&
    ruta !== '/imagen-servicio.png'
  ) {
    return ruta
  }

  // Si es un servicio original, mostramos su imagen.
  // Si es nuevo, mostramos el logo predeterminado.
  return imagenesServicios[servicio.id]
    ?? '/imagen-servicio.png'
}

function GestionServicios() {

  // CONSERVADO: lista de servicios.
  const [servicios, setServicios] = useState([])

  // NUEVO: estados para controlar las solicitudes.
  const [cargando, setCargando] = useState(true)
  const [procesando, setProcesando] = useState(false)
  const [error, setError] = useState('')

  // CONSERVADO: datos para crear servicios.
  const [nombre, setNombre] = useState('')
  const [precio, setPrecio] = useState('')

  // NUEVO: atributos adicionales del backend.
  const [descripcion, setDescripcion] = useState('')
  const [imagenUrl, setImagenUrl] = useState('')
  const [activo, setActivo] = useState(true)

  // CONSERVADO: ID del servicio que editamos.
  const [idEditando, setIdEditando] = useState(null)

  // CONSERVADO: campos originales de edición.
  const [nombreEditar, setNombreEditar] = useState('')
  const [precioEditar, setPrecioEditar] = useState('')

  // NUEVO: campos adicionales de edición.
  const [descripcionEditar, setDescripcionEditar] = useState('')
  const [imagenUrlEditar, setImagenUrlEditar] = useState('')
  const [activoEditar, setActivoEditar] = useState(true)


  // ==========================================
  // R - NUEVO: LISTAR SERVICIOS DESDE MYSQL
  // ==========================================

  async function cargarServicios() {

    setCargando(true)
    setError('')

    try {

      // GET /api/servicios
      const datos = await listarServicios()

      // Guardamos en pantalla los datos de MySQL.
      setServicios(datos)

    } catch (error) {

      console.error('Error al cargar servicios:', error)

      setError('NO FUE POSIBLE CARGAR LOS SERVICIOS')

    } finally {

      setCargando(false)
    }
  }


  // ==========================================
  // NUEVO: CARGAR AL INGRESAR AL PANEL
  // ==========================================

  useEffect(() => {

    cargarServicios()

  }, [])


  // ==========================================
  // NUEVO: VALIDAR NOMBRE Y PRECIO
  // ==========================================

  function datosValidos(nombreServicio, precioServicio) {

    return (
      nombreServicio.trim() !== '' &&
      precioServicio !== '' &&
      Number.isFinite(Number(precioServicio)) &&
      Number(precioServicio) > 0
    )
  }


  // ==========================================
  // C - ACTUALIZADO: CREAR UN SERVICIO
  // ==========================================

  async function agregarServicio(evento) {

    evento.preventDefault()

    if (procesando) {
      return
    }

    // CONSERVADO: validamos nombre y precio.
    if (!datosValidos(nombre, precio)) {

      alert('DEBES INGRESAR UN NOMBRE Y UN PRECIO VÁLIDO')

      return
    }

    // NUEVO: validamos la descripción.
    if (descripcion.trim() === '') {

      alert('DEBES INGRESAR UNA DESCRIPCIÓN')

      return
    }

    // ACTUALIZADO:
    // Ya no utilizamos Date.now() para crear el ID.
    // MySQL genera automáticamente el identificador.

    const nuevoServicio = {

      nombre: nombre.trim(),
      precio: Number(precio),
      descripcion: descripcion.trim(),
      imagenUrl: imagenUrl.trim() || '/imagen-servicio.png',
      activo: activo

    }

    setProcesando(true)

    try {

      // POST /api/servicios
      await crearServicio(nuevoServicio)

      alert('SERVICIO CREADO CORRECTAMENTE')

      // Limpiamos los campos del formulario.
      setNombre('')
      setPrecio('')
      setDescripcion('')
      setImagenUrl('')
      setActivo(true)

      // Consultamos nuevamente MySQL.
      await cargarServicios()

    } catch (error) {

      console.error('Error al crear servicio:', error)

      alert('NO FUE POSIBLE CREAR EL SERVICIO')

    } finally {

      setProcesando(false)
    }
  }


  // ==========================================
  // R - ACTUALIZADO: BUSCAR SERVICIO POR ID
  // ==========================================

  async function editarServicio(servicio) {

    if (procesando) {
      return
    }

    setProcesando(true)

    try {

      // GET /api/servicios/{id}
      // Recuperamos los datos actuales desde MySQL.

      const datos = await buscarServicioPorId(servicio.id)

      setIdEditando(datos.id)

      // Colocamos los datos en el formulario.
      setNombreEditar(datos.nombre)
      setPrecioEditar(String(datos.precio))
      setDescripcionEditar(datos.descripcion ?? '')
      setImagenUrlEditar(datos.imagenUrl ?? '')
      setActivoEditar(datos.activo === true)

    } catch (error) {

      console.error('Error al buscar servicio:', error)

      alert('NO FUE POSIBLE OBTENER EL SERVICIO')

    } finally {

      setProcesando(false)
    }
  }


  // ==========================================
  // U - ACTUALIZADO: GUARDAR EDICIÓN
  // ==========================================

  async function guardarEdicion(evento) {

    evento.preventDefault()

    if (procesando) {
      return
    }

    // Validamos los datos modificados.
    if (!datosValidos(nombreEditar, precioEditar)) {

      alert('DEBES INGRESAR UN NOMBRE Y UN PRECIO VÁLIDO')

      return
    }

    if (descripcionEditar.trim() === '') {

      alert('DEBES INGRESAR UNA DESCRIPCIÓN')

      return
    }

    // Enviamos todos los atributos para evitar
    // perder información del servicio existente.

    const servicioActualizado = {

      nombre: nombreEditar.trim(),
      precio: Number(precioEditar),
      descripcion: descripcionEditar.trim(),
      imagenUrl: imagenUrlEditar.trim() || '/imagen-servicio.png',
      activo: activoEditar

    }

    setProcesando(true)

    try {

      // PUT /api/servicios/{id}
      await actualizarServicio(
        idEditando,
        servicioActualizado
      )

      alert('SERVICIO ACTUALIZADO CORRECTAMENTE')

      cancelarEdicion()

      // Recuperamos los datos actualizados.
      await cargarServicios()

    } catch (error) {

      console.error('Error al actualizar servicio:', error)

      alert('NO FUE POSIBLE ACTUALIZAR EL SERVICIO')

    } finally {

      setProcesando(false)
    }
  }


  // ==========================================
  // CONSERVADO: CANCELAR LA EDICIÓN
  // ==========================================

  function cancelarEdicion() {

    setIdEditando(null)
    setNombreEditar('')
    setPrecioEditar('')

    // NUEVO: limpiamos los campos adicionales.
    setDescripcionEditar('')
    setImagenUrlEditar('')
    setActivoEditar(true)
  }


  // ==========================================
  // D - ACTUALIZADO: ELIMINAR SERVICIO
  // ==========================================

  async function eliminarServicio(id) {

    if (procesando) {
      return
    }

    // NUEVO: solicitamos confirmación antes
    // de eliminar permanentemente en MySQL.

    const confirmar = window.confirm(
      '¿ESTÁS SEGURO DE ELIMINAR ESTE SERVICIO?'
    )

    if (!confirmar) {
      return
    }

    setProcesando(true)

    try {

      // DELETE /api/servicios/{id}
      await eliminarServicioAPI(id)

      alert('SERVICIO ELIMINADO CORRECTAMENTE')

      if (idEditando === id) {

        cancelarEdicion()
      }

      // Consultamos nuevamente MySQL.
      await cargarServicios()

    } catch (error) {

      console.error('Error al eliminar servicio:', error)

      alert('NO FUE POSIBLE ELIMINAR EL SERVICIO')

    } finally {

      setProcesando(false)
    }
  }


  // ==========================================
  // CONSERVADO Y ACTUALIZADO:
  // ESTRUCTURA VISUAL DEL CRUD
  // ==========================================

  return (
    <section>

      <h2>Gestión de servicios</h2>

      {/* FORMULARIO PARA CREAR SERVICIOS */}

      <form onSubmit={agregarServicio}>

        {/* CONSERVADO: nombre */}

        <label htmlFor="nombreServicio">
          Nombre del servicio
        </label>

        <input
          id="nombreServicio"
          type="text"
          value={nombre}
          onChange={(evento) => setNombre(evento.target.value)}
        />


        {/* CONSERVADO: precio */}

        <label htmlFor="precioServicio">
          Precio del servicio
        </label>

        <input
          id="precioServicio"
          type="number"
          min="1"
          value={precio}
          onChange={(evento) => setPrecio(evento.target.value)}
        />


        {/* NUEVO: descripción */}

        <label htmlFor="descripcionServicio">
          Descripción del servicio
        </label>

        <textarea
          id="descripcionServicio"
          value={descripcion}
          onChange={(evento) => setDescripcion(evento.target.value)}
        />


        {/* NUEVO: dirección de la imagen */}

        <label htmlFor="imagenServicio">
          URL de la imagen
        </label>

        <input
          id="imagenServicio"
          type="text"
          value={imagenUrl}
          placeholder="/imagen-servicio.png"
          onChange={(evento) => setImagenUrl(evento.target.value)}
        />


        {/* NUEVO: estado del servicio */}

        <label htmlFor="activoServicio">

          <input
            id="activoServicio"
            type="checkbox"
            checked={activo}
            onChange={(evento) => setActivo(evento.target.checked)}
          />

          Servicio activo

        </label>


        {/* CONSERVADO: botón de creación */}

        <button
          type="submit"
          disabled={procesando}
        >
          {procesando ? 'Procesando...' : 'Agregar servicio'}
        </button>

      </form>


      {/* LISTA DE SERVICIOS */}

      <h3>Servicios agregados</h3>


      {/* NUEVO: mensaje de carga */}

      {cargando && (
        <p>Cargando servicios desde MySQL...</p>
      )}


      {/* NUEVO: mensaje de error */}

      {error && (
        <p>{error}</p>
      )}


      {/* MOSTRAR SERVICIOS */}

      {!cargando && !error && (

        servicios.length === 0 ? (

          <p>Todavía no hay servicios agregados.</p>

        ) : (

          <ul>

            {servicios.map((servicio) => (

              <li key={servicio.id}>

              {/* ACTUALIZADO: imagen correspondiente al servicio */}

              <img
                src={obtenerImagenServicio(servicio)}
                alt={`Imagen de ${servicio.nombre}`}
                width="100"
                onError={(evento) => {
                  // Si la imagen no existe, mostramos el logo.
                  if (!evento.currentTarget.src.endsWith('/imagen-servicio.png')) {
                    evento.currentTarget.src = '/imagen-servicio.png'
                  }
                }}
              />

                {/* CONSERVADO: nombre y precio */}

                <p>
                  {servicio.nombre} - ${servicio.precio}
                </p>


                {/* NUEVO: descripción */}

                <p>{servicio.descripcion}</p>


                {/* NUEVO: estado */}

                <p>
                  Estado: {servicio.activo ? 'Activo' : 'Inactivo'}
                </p>


                {/* CONSERVADO: botón editar */}

                <button
                  type="button"
                  disabled={procesando}
                  onClick={() => editarServicio(servicio)}
                >
                  Editar
                </button>


                {/* CONSERVADO: botón eliminar */}

                <button
                  type="button"
                  disabled={procesando}
                  onClick={() => eliminarServicio(servicio.id)}
                >
                  Eliminar
                </button>


                {/* FORMULARIO DE EDICIÓN */}

                {idEditando === servicio.id && (

                  <form onSubmit={guardarEdicion}>

                    <h4>Editar servicio</h4>


                    {/* CONSERVADO: editar nombre */}

                    <label htmlFor="nombreEditar">
                      Nuevo nombre
                    </label>

                    <input
                      id="nombreEditar"
                      type="text"
                      value={nombreEditar}
                      onChange={(evento) =>
                        setNombreEditar(evento.target.value)
                      }
                    />


                    {/* CONSERVADO: editar precio */}

                    <label htmlFor="precioEditar">
                      Nuevo precio
                    </label>

                    <input
                      id="precioEditar"
                      type="number"
                      min="1"
                      value={precioEditar}
                      onChange={(evento) =>
                        setPrecioEditar(evento.target.value)
                      }
                    />


                    {/* NUEVO: editar descripción */}

                    <label htmlFor="descripcionEditar">
                      Nueva descripción
                    </label>

                    <textarea
                      id="descripcionEditar"
                      value={descripcionEditar}
                      onChange={(evento) =>
                        setDescripcionEditar(evento.target.value)
                      }
                    />


                    {/* NUEVO: editar imagen */}

                    <label htmlFor="imagenUrlEditar">
                      URL de la imagen
                    </label>

                    <input
                      id="imagenUrlEditar"
                      type="text"
                      value={imagenUrlEditar}
                      onChange={(evento) =>
                        setImagenUrlEditar(evento.target.value)
                      }
                    />


                    {/* NUEVO: editar estado */}

                    <label htmlFor="activoEditar">

                      <input
                        id="activoEditar"
                        type="checkbox"
                        checked={activoEditar}
                        onChange={(evento) =>
                          setActivoEditar(evento.target.checked)
                        }
                      />

                      Servicio activo

                    </label>


                    {/* CONSERVADO: guardar cambios */}

                    <button
                      type="submit"
                      disabled={procesando}
                    >
                      Guardar cambios
                    </button>


                    {/* CONSERVADO: cancelar */}

                    <button
                      type="button"
                      disabled={procesando}
                      onClick={cancelarEdicion}
                    >
                      Cancelar
                    </button>

                  </form>

                )}

              </li>

            ))}

          </ul>

        )

      )}

    </section>
  )
}

export default GestionServicios