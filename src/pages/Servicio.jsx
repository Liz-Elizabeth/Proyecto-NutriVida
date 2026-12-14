/*
  PÁGINA: Servicio.jsx
  PROYECTO: NutriVida
  TERCERA EVALUACIÓN

  CONSERVADO:
  - Portada original.
  - Imágenes y profesionales.
  - Información adicional.
  - Diseño alternado.
  - Navegación mediante identificadores.

  ACTUALIZADO:
  - Nombre, precio y descripción desde MySQL.

  NUEVO:
  - Conexión mediante Axios.
  - Servicios activos.
  - Servicios nuevos registrados por el administrador.
  - Estados de carga y error.
*/

import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'

import DetalleServicio from '../components/organismos/DetalleServicio.jsx'

// NUEVO: conexión con nuestro backend.
import { listarServicios } from '../services/servicioService.js'

// CONSERVADO: imágenes originales.
import imagenIntegral from '../assets/img/plan-integral-mensual.jpg'
import imagenConsulta from '../assets/img/consulta-nutricional.jpg'
import imagenPeso from '../assets/img/habitos-saludables.png'
import imagenDeportiva from '../assets/img/plan-nutricion-deportiva.png'
import imagenVegetariano from '../assets/img/plan-vegetariano-vegano.png'
import imagenSeguimiento from '../assets/img/pack-seguimiento.png'

// CONSERVADO: fotografías de profesionales.
import imagenCamila from '../assets/img/nutricionista-camila-soto.png'
import imagenValentina from '../assets/img/nutricionista-valentina-munoz.png'
import imagenFelipe from '../assets/img/nutricionista-felipe-herrera.png'
import imagenDaniela from '../assets/img/nutricionista-daniela-rojas.png'

// ACTUALIZADO:
// Relacionamos los detalles originales con los ID de MySQL.

const detallesOriginales = {

  3: {
    id: 'plan-integral',
    imagen: imagenIntegral,
    tipo: 'PLAN COMPLETO',

    incluye: [
      'Evaluación nutricional inicial.',
      'Plan alimentario personalizado.',
      'Definición de objetivos.',
      'Seguimiento durante el mes.',
      'Ajustes según evolución.'
    ],

    profesionales: [
      {
        nombre: 'Camila Soto',
        especialidad: 'Nutrición Clínica y Control de Peso',
        imagen: imagenCamila
      },
      {
        nombre: 'Valentina Muñoz',
        especialidad: 'Nutrición Vegetariana y Vegana',
        imagen: imagenValentina
      }
    ],

    informacionExtra:
      'Este plan ofrece mayor acompañamiento que una consulta individual, ya que incluye seguimiento y ajustes durante el proceso.'
  },

  2: {
    id: 'consulta-inicial',
    imagen: imagenConsulta,
    tipo: 'PRIMERA ATENCIÓN',

    incluye: [
      'Entrevista nutricional.',
      'Revisión de hábitos alimentarios.',
      'Registro de antecedentes.',
      'Definición de objetivos.',
      'Orientación inicial.'
    ],

    profesionales: [
      {
        nombre: 'Camila Soto',
        especialidad: 'Nutrición Clínica',
        imagen: imagenCamila
      },
      {
        nombre: 'Felipe Herrera',
        especialidad: 'Nutrición Clínica y Metabólica',
        imagen: imagenFelipe
      }
    ],

    informacionExtra:
      'Esta consulta es ideal para comenzar. Después de la evaluación, el profesional puede orientar al paciente hacia un plan específico.'
  },

  4: {
    id: 'control-peso',
    imagen: imagenPeso,
    tipo: 'HÁBITOS Y OBJETIVOS',

    incluye: [
      'Evaluación nutricional.',
      'Registro de mediciones.',
      'Plan alimentario personalizado.',
      'Definición de metas.',
      'Control de progreso.'
    ],

    profesionales: [
      {
        nombre: 'Camila Soto',
        especialidad: 'Control de Peso',
        imagen: imagenCamila
      },
      {
        nombre: 'Felipe Herrera',
        especialidad: 'Nutrición Metabólica',
        imagen: imagenFelipe
      }
    ],

    informacionExtra:
      'El objetivo es realizar cambios progresivos en la alimentación y revisar la evolución del paciente durante los controles.'
  },

  5: {
    id: 'nutricion-deportiva',
    imagen: imagenDeportiva,
    tipo: 'ACTIVIDAD FÍSICA',

    incluye: [
      'Evaluación nutricional.',
      'Revisión de actividad física.',
      'Planificación alimentaria.',
      'Orientación pre y post ejercicio.',
      'Seguimiento de objetivos.'
    ],

    profesionales: [
      {
        nombre: 'Daniela Rojas',
        especialidad: 'Nutrición Deportiva',
        imagen: imagenDaniela
      }
    ],

    informacionExtra:
      'El plan considera el tipo de actividad, frecuencia de entrenamiento y objetivos de cada persona.'
  },

  6: {
    id: 'vegetariano-vegano',
    imagen: imagenVegetariano,
    tipo: 'ALIMENTACIÓN BASADA EN PLANTAS',

    incluye: [
      'Evaluación alimentaria.',
      'Revisión de hábitos.',
      'Planificación personalizada.',
      'Educación alimentaria.',
      'Seguimiento.'
    ],

    profesionales: [
      {
        nombre: 'Valentina Muñoz',
        especialidad: 'Nutrición Vegetariana y Vegana',
        imagen: imagenValentina
      }
    ],

    informacionExtra:
      'La planificación considera las preferencias alimentarias y necesidades individuales de cada paciente.'
  },

  7: {
    id: 'seguimiento',
    imagen: imagenSeguimiento,
    tipo: 'CONTINUIDAD',

    incluye: [
      'Control de progreso.',
      'Revisión de objetivos.',
      'Revisión de mediciones.',
      'Ajustes del plan.',
      'Nuevas recomendaciones.'
    ],

    profesionales: [
      {
        nombre: 'Camila Soto',
        especialidad: 'Nutrición Clínica',
        imagen: imagenCamila
      },
      {
        nombre: 'Valentina Muñoz',
        especialidad: 'Nutrición Vegetariana y Vegana',
        imagen: imagenValentina
      }
    ],

    informacionExtra:
      'Este servicio está dirigido a pacientes que ya cuentan con una evaluación y un plan previo.'
  }
}

// CONSERVADO: orden visual original.
const ordenOriginal = [3, 2, 4, 5, 6, 7]

// NUEVO: información para servicios nuevos.
function obtenerDetalles(servicio) {

  return detallesOriginales[servicio.id] ?? {
    id: `servicio-${servicio.id}`,
    imagen: '/imagen-servicio.png',
    tipo: 'SERVICIO NUTRICIONAL',
    incluye: [],
    profesionales: [],
    informacionExtra: 'Consulta con NutriVida para obtener más información.'
  }
}

// NUEVO: obtenemos la imagen correspondiente.
function obtenerImagenServicio(servicio, detalles) {

  const ruta = servicio.imagenUrl?.trim()

  if (
    ruta &&
    ruta !== 'consulta-inicial.jpg' &&
    ruta !== '/imagen-servicio.png'
  ) {
    return ruta
  }

  return detalles.imagen
}

// NUEVO: convertimos el precio a pesos chilenos.
function formatearPrecio(precio) {

  return new Intl.NumberFormat('es-CL', {
    style: 'currency',
    currency: 'CLP'
  }).format(precio)
}

function Servicio() {

  // CONSERVADO: dirección actual del navegador.
  const location = useLocation()

  // NUEVO: estados para los datos del backend.
  const [servicios, setServicios] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')

  // NUEVO: consultar servicios desde MySQL.
  useEffect(() => {

    async function cargarServicios() {

      try {

        const datos = await listarServicios()

        // Mostramos solamente los servicios activos.
        const activos = datos.filter(
          servicio => servicio.activo === true
        )

        // Conservamos el orden original.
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

  // ACTUALIZADO:
  // Esperamos que lleguen los datos antes
  // de desplazarnos al servicio seleccionado.

  useEffect(() => {

    if (cargando || !location.hash) {
      return
    }

    const idServicio = location.hash.substring(1)

    const seccion = document.getElementById(idServicio)

    if (seccion) {

      seccion.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      })
    }

  }, [location.hash, cargando, servicios])

  return (
    <main>

      {/* CONSERVADO: portada original */}

      <section className="portada-interna">

        <div className="contenedor">

          <p className="etiqueta">
            SERVICIOS NUTRICIONALES
          </p>

          <h1>
            Detalle de nuestros servicios
          </h1>

          <p>
            Conoce qué incluye cada alternativa y los
            profesionales que pueden acompañarte.
          </p>

          <Link
            to="/servicios"
            className="boton-secundario"
          >
            Volver a Servicios
          </Link>

        </div>

      </section>

      {/* NUEVO: mensajes de carga y error */}

      {cargando && (
        <p>Cargando servicios...</p>
      )}

      {error && (
        <p role="alert">{error}</p>
      )}

      {!cargando && !error && servicios.length === 0 && (
        <p>No hay servicios disponibles.</p>
      )}

      {/* ACTUALIZADO:
          Generamos los detalles con los datos de MySQL.
      */}

      {servicios.map((servicio, indice) => {

        const detalles = obtenerDetalles(servicio)

        return (

          <DetalleServicio

            key={servicio.id}

            id={detalles.id}

            alterno={indice % 2 !== 0}

            imagen={obtenerImagenServicio(
              servicio,
              detalles
            )}

            nombre={servicio.nombre}

            tipo={detalles.tipo}

            descripcion={servicio.descripcion}

            incluye={detalles.incluye}

            profesionales={detalles.profesionales}

            precio={formatearPrecio(servicio.precio)}

            informacionExtra={detalles.informacionExtra}

          />

        )
      })}

    </main>
  )
}

export default Servicio