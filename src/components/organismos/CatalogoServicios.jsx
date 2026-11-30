/*
  ORGANISMO: CatalogoServicios.jsx

  PROYECTO: NutriVida
  ARQUITECTURA: Atomic Design

  FUNCION ORIGINAL:
  Mostrar las tarjetas de los servicios de NutriVida.

  ACTUALIZACION - TERCERA EVALUACION:
  Conectamos el catalogo con Spring Boot mediante Axios.

  ANTES:
  Los nombres, precios y descripciones estaban
  escritos directamente en un arreglo de JavaScript.

  AHORA:
  Los datos principales se obtienen desde MySQL
  mediante nuestra API REST.

  CONSERVAMOS:
  - Las imagenes originales.
  - Los profesionales.
  - Las especialidades.
  - Los estilos CSS.
  - La molecula TarjetaServicio.
  - La estructura Atomic Design.
*/

// NUEVO: importamos los Hooks de React.
//
// useState permite almacenar los datos recibidos.
// useEffect permite ejecutar la consulta al backend
// cuando se carga el componente.
import { useState, useEffect } from 'react'

// NUEVO: importamos la funcion que consulta
// los servicios del backend mediante Axios.
import { listarServicios } from '../../services/servicioService.js'

// CONSERVADO: importamos la tarjeta reutilizable.
import TarjetaServicio from '../moleculas/TarjetaServicio.jsx'

// CONSERVADO: imagenes originales de los servicios.
import imagenIntegral from '../../assets/img/plan-integral-mensual.jpg'
import imagenConsulta from '../../assets/img/consulta-nutricional.jpg'
import imagenPeso from '../../assets/img/habitos-saludables.png'
import imagenDeportiva from '../../assets/img/plan-nutricion-deportiva.png'
import imagenVegetariano from '../../assets/img/plan-vegetariano-vegano.png'
import imagenSeguimiento from '../../assets/img/pack-seguimiento.png'

// CONSERVADO: fotografias originales de los profesionales.
import imagenCamila from '../../assets/img/nutricionista-camila-soto.png'
import imagenFelipe from '../../assets/img/nutricionista-felipe-herrera.png'
import imagenDaniela from '../../assets/img/nutricionista-daniela-rojas.png'
import imagenValentina from '../../assets/img/nutricionista-valentina-munoz.png'


/*
  ACTUALIZADO: informacion visual de los servicios.

  Antes este arreglo contenia todos los datos.

  Ahora solamente contiene la informacion visual
  que todavia no existe en nuestra base de datos.

  Utilizamos los ID reales de MySQL para relacionar
  cada servicio con sus imagenes y profesionales.

  De esta manera, si el administrador cambia el
  nombre o el precio, no perdemos las imagenes.
*/

const detallesVisuales = {

  // ID 3: Plan Integral Mensual
  3: {
    imagen: imagenIntegral,
    tipo: 'PLAN COMPLETO',
    incluye: [
      'Evaluación inicial',
      'Plan personalizado',
      'Seguimiento mensual'
    ],
    tituloProfesionales: 'Profesionales',
    profesionales: [
      {
        nombre: 'Camila Soto',
        especialidad: 'Nutrición clínica',
        imagen: imagenCamila
      },
      {
        nombre: 'Valentina Muñoz',
        especialidad: 'Nutrición plant-based',
        imagen: imagenValentina
      }
    ],
    etiquetaPrecio: 'Valor del plan',
    enlace: '/servicio#plan-integral'
  },

  // ID 2: Consulta Nutricional Inicial
  2: {
    imagen: imagenConsulta,
    tipo: 'PRIMERA ATENCIÓN',
    incluye: [
      'Entrevista nutricional',
      'Revisión de hábitos',
      'Orientación inicial'
    ],
    tituloProfesionales: 'Profesionales',
    profesionales: [
      {
        nombre: 'Camila Soto',
        especialidad: 'Nutrición clínica',
        imagen: imagenCamila
      },
      {
        nombre: 'Felipe Herrera',
        especialidad: 'Nutrición metabólica',
        imagen: imagenFelipe
      }
    ],
    etiquetaPrecio: 'Valor de consulta',
    enlace: '/servicio#consulta-inicial'
  },

  // ID 4: Plan Control de Peso
  4: {
    imagen: imagenPeso,
    tipo: 'CAMBIO DE HÁBITOS',
    incluye: [
      'Evaluación',
      'Plan personalizado',
      'Control de progreso'
    ],
    tituloProfesionales: 'Profesionales',
    profesionales: [
      {
        nombre: 'Camila Soto',
        especialidad: 'Control de peso',
        imagen: imagenCamila
      },
      {
        nombre: 'Felipe Herrera',
        especialidad: 'Nutrición metabólica',
        imagen: imagenFelipe
      }
    ],
    etiquetaPrecio: 'Valor del plan',
    enlace: '/servicio#control-peso'
  },

  // ID 5: Plan Nutricion Deportiva
  5: {
    imagen: imagenDeportiva,
    tipo: 'ACTIVIDAD FÍSICA',
    incluye: [
      'Evaluación deportiva',
      'Plan alimentario',
      'Seguimiento'
    ],
    tituloProfesionales: 'Especialista',
    profesionales: [
      {
        nombre: 'Daniela Rojas',
        especialidad: 'Nutrición deportiva',
        imagen: imagenDaniela
      }
    ],
    etiquetaPrecio: 'Valor del plan',
    enlace: '/servicio#nutricion-deportiva'
  },

  // ID 6: Plan Vegetariano y Vegano
  6: {
    imagen: imagenVegetariano,
    tipo: 'ALIMENTACIÓN PLANT-BASED',
    incluye: [
      'Evaluación alimentaria',
      'Plan personalizado',
      'Educación nutricional'
    ],
    tituloProfesionales: 'Especialista',
    profesionales: [
      {
        nombre: 'Valentina Muñoz',
        especialidad: 'Nutrición vegetariana y vegana',
        imagen: imagenValentina
      }
    ],
    etiquetaPrecio: 'Valor del plan',
    enlace: '/servicio#vegetariano-vegano'
  },

  // ID 7: Pack de Seguimiento
  7: {
    imagen: imagenSeguimiento,
    tipo: 'CONTINUIDAD',
    incluye: [
      'Control de progreso',
      'Revisión de objetivos',
      'Ajustes del plan'
    ],
    tituloProfesionales: 'Profesionales',
    profesionales: [
      {
        nombre: 'Camila Soto',
        especialidad: 'Nutrición clínica',
        imagen: imagenCamila
      },
      {
        nombre: 'Valentina Muñoz',
        especialidad: 'Nutrición plant-based',
        imagen: imagenValentina
      }
    ],
    etiquetaPrecio: 'Valor del pack',
    enlace: '/servicio#seguimiento'
  }
}


/*
  NUEVO: orden original del catalogo.

  Conservamos el orden visual que tenia nuestra
  pagina antes de conectarla con MySQL.
*/

const ordenOriginal = [3, 2, 4, 5, 6, 7]


/*
  NUEVO: detalles visuales predeterminados.

  Si el administrador registra un nuevo servicio,
  este no tendra fotografias ni profesionales
  definidos en el arreglo anterior.

  Utilizamos valores predeterminados para evitar
  errores al mostrar su tarjeta.

  La navegacion al detalle de los nuevos servicios
  se implementara al actualizar DetalleServicio.
*/

const detallesPredeterminados = {
  imagen: imagenConsulta,
  tipo: 'SERVICIO NUTRICIONAL',
  incluye: [],
  tituloProfesionales: 'Profesionales',
  profesionales: [],
  etiquetaPrecio: 'Valor del servicio',
  enlace: '/servicios'
}


/*
  NUEVO: funcion para convertir el precio numerico
  recibido desde MySQL a pesos chilenos.

  Ejemplo:
  MySQL entrega: 35000
  React muestra: $35.000
*/



// NUEVO: obtenemos la imagen registrada en MySQL.
// Conservamos las imágenes originales cuando
// no existe una dirección personalizada.

function obtenerImagenServicio(servicio, detalles) {

  const ruta = servicio.imagenUrl?.trim()

  if (
    ruta &&
    ruta !== 'consulta-inicial.jpg' &&
    ruta !== '/imagen-servicio.png'
  ) {
    return ruta
  }

  return detallesVisuales[servicio.id]
    ? detalles.imagen
    : '/imagen-servicio.png'
}

function formatearPrecio(precio) {

  return new Intl.NumberFormat('es-CL', {
    style: 'currency',
    currency: 'CLP'
  }).format(precio)

}


// ORGANISMO: componente principal del catalogo.
function CatalogoServicios() {

  /*
    NUEVO: estados del componente.

    Antes los servicios estaban escritos directamente
    en un arreglo fijo.

    Ahora utilizamos useState para guardar los
    servicios que llegan desde nuestro backend.
  */

  const [servicios, setServicios] = useState([])

  // Indica si estamos esperando la respuesta del backend.
  const [cargando, setCargando] = useState(true)

  // Guarda un mensaje si ocurre un error de conexion.
  const [error, setError] = useState('')


  /*
    NUEVO: useEffect.

    Ejecuta la consulta cuando se monta el componente.

    El arreglo vacio [] indica que no depende
    de cambios en otros estados.
  */

  useEffect(() => {

    // Funcion asincrona para consultar el backend.
    async function cargarServicios() {

      try {

        // Indicamos que comienza la carga.
        setCargando(true)

        // Limpiamos errores anteriores.
        setError('')

        /*
          Solicitamos los servicios mediante Axios.

          React -> servicioService.js -> api.js
          -> Spring Boot -> MySQL
        */

        const datos = await listarServicios()

        /*
          Mostramos solamente los servicios activos.

          Si el administrador desactiva un servicio,
          este no aparecera en el catalogo publico.
        */

        const serviciosActivos = datos.filter(
          servicio => servicio.activo === true
        )

        /*
          Ordenamos los servicios para conservar
          el diseno original de NutriVida.

          Los servicios nuevos se muestran al final.
        */

        const serviciosOrdenados = serviciosActivos.sort(
          (a, b) => {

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
          }
        )

        /*
          Guardamos los datos recibidos.

          React actualizara automaticamente
          las tarjetas del catalogo.
        */

        setServicios(serviciosOrdenados)

      } catch (error) {

        // Capturamos posibles errores de conexion.
        console.error(
          'Error al cargar los servicios:',
          error
        )

        setError(
          'No fue posible cargar los servicios. Intente nuevamente.'
        )

      } finally {

        // Finalizamos la carga, exista o no un error.
        setCargando(false)

      }

    }

    // Ejecutamos la funcion de consulta.
    cargarServicios()

  }, [])


  /*
    CONSERVADO: estructura visual original.

    Mantenemos las clases CSS, el contenedor,
    la lista de servicios y TarjetaServicio.
  */

  return (

    <section className="seccion catalogo-servicios">

      <div className="contenedor">

        {/* NUEVO: mensaje mientras esperamos los datos. */}

        {cargando && (
          <p>Cargando servicios...</p>
        )}

        {/* NUEVO: mensaje si falla la conexion. */}

        {error && (
          <p role="alert">{error}</p>
        )}

        {/* NUEVO: mensaje si no existen servicios activos. */}

        {!cargando && !error && servicios.length === 0 && (
          <p>No hay servicios disponibles.</p>
        )}

        <div className="lista-servicios">

          {/*
            ACTUALIZADO: recorremos los servicios
            recibidos desde MySQL.
          */}

          {servicios.map((servicio) => {

            /*
              Relacionamos el ID de MySQL con
              las imagenes y detalles originales.
            */

            const detalles =
              detallesVisuales[servicio.id]
              ?? detallesPredeterminados

            return (

              <TarjetaServicio

                key={servicio.id}
                idServicio={servicio.id}

                imagen={obtenerImagenServicio(servicio, detalles)}

                nombre={servicio.nombre}

                tipo={detalles.tipo}

                descripcion={servicio.descripcion}

                incluye={detalles.incluye}

                tituloProfesionales={
                  detalles.tituloProfesionales
                }

                profesionales={detalles.profesionales}

                etiquetaPrecio={detalles.etiquetaPrecio}

                precio={formatearPrecio(servicio.precio)}

                // ACTUALIZADO: enlace para servicios originales y nuevos.
                enlace={
                  detallesVisuales[servicio.id]
                    ? detalles.enlace
                    : `/servicio#servicio-${servicio.id}`
                }

              />

            )

          })}

        </div>

      </div>

    </section>

  )

}

// CONSERVADO: exportamos nuestro organismo.
export default CatalogoServicios