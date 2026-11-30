
/**
 * @vitest-environment jsdom
 *
 * NUTRIVIDA - PRUEBAS DEL ADMINISTRADOR
 *
 * Componente: GestionServicios.jsx
 *
 * Patrón AAA:
 * Arrange = Preparar
 * Act = Actuar
 * Assert = Comprobar
 */

import {
  describe,
  it,
  expect,
  vi,
  beforeEach,
  afterEach
} from 'vitest'

import {
  render,
  screen,
  fireEvent,
  cleanup,
  within
} from '@testing-library/react'

import GestionServicios from '../components/organismos/GestionServicios.jsx'

// Simulamos las llamadas Axios para probar el CRUD sin backend activo.
let serviciosDB = []
let siguienteId = 1

vi.mock('../services/servicioService.js', () => ({
  listarServicios: vi.fn(async () => [...serviciosDB]),
  buscarServicioPorId: vi.fn(async (id) => serviciosDB.find((s) => s.id === id)),
  crearServicio: vi.fn(async (datos) => {
    const nuevo = { ...datos, id: siguienteId++ }
    serviciosDB.push(nuevo)
    return nuevo
  }),
  actualizarServicio: vi.fn(async (id, datos) => {
    serviciosDB = serviciosDB.map((s) => (s.id === id ? { ...datos, id } : s))
    return serviciosDB.find((s) => s.id === id)
  }),
  eliminarServicio: vi.fn(async (id) => {
    serviciosDB = serviciosDB.filter((s) => s.id !== id)
  })
}))

function crearServicio(nombre, precio, descripcion = 'Descripción de prueba') {
  fireEvent.change(screen.getByLabelText('Nombre del servicio'), {
    target: { value: nombre }
  })
  fireEvent.change(screen.getByLabelText('Precio del servicio'), {
    target: { value: String(precio) }
  })
  fireEvent.change(screen.getByLabelText('Descripción del servicio'), {
    target: { value: descripcion }
  })
  fireEvent.click(screen.getByRole('button', { name: 'Agregar servicio' }))
}

beforeEach(() => {
  serviciosDB = []
  siguienteId = 1
  vi.spyOn(window, 'alert').mockImplementation(() => {})
  vi.spyOn(window, 'confirm').mockImplementation(() => true)
})

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

describe('CRUD de servicios NutriVida', () => {

  it('Muestra mensaje cuando no hay servicios', async () => {
    render(<GestionServicios />)
    const mensaje = await screen.findByText('Todavía no hay servicios agregados.')
    expect(mensaje).toBeTruthy()
  })

  it('Rechaza un servicio sin nombre', async () => {
    render(<GestionServicios />)
    await screen.findByText('Todavía no hay servicios agregados.')

    crearServicio('', 20000)

    expect(window.alert).toHaveBeenCalledWith(
      'DEBES INGRESAR UN NOMBRE Y UN PRECIO VÁLIDO'
    )
    expect(screen.getByText('Todavía no hay servicios agregados.')).toBeTruthy()
  })

  it('Rechaza servicios con precio igual a cero', async () => {
    render(<GestionServicios />)
    await screen.findByText('Todavía no hay servicios agregados.')

    fireEvent.change(screen.getByLabelText('Nombre del servicio'), {
      target: { value: 'Consulta de prueba' }
    })
    fireEvent.change(screen.getByLabelText('Precio del servicio'), {
      target: { value: '0' }
    })

    const formulario = screen.getByRole('button', {
      name: 'Agregar servicio'
    }).closest('form')
    fireEvent.submit(formulario)

    expect(window.alert).toHaveBeenCalledWith(
      'DEBES INGRESAR UN NOMBRE Y UN PRECIO VÁLIDO'
    )
    expect(screen.getByText('Todavía no hay servicios agregados.')).toBeTruthy()
  })

  it('Agrega correctamente un servicio nuevo', async () => {
    render(<GestionServicios />)
    await screen.findByText('Todavía no hay servicios agregados.')

    crearServicio('Consulta inicial', 20000)

    expect(await screen.findByText('Consulta inicial - $20000')).toBeTruthy()

    const imagen = screen.getByRole('img', { name: 'Imagen de Consulta inicial' })
    expect(imagen.getAttribute('src')).toBe('/imagen-servicio.png')
    expect(screen.getByLabelText('Nombre del servicio').value).toBe('')
    expect(screen.getByLabelText('Precio del servicio').value).toBe('')
  })

  it('Permite editar nombre y precio del servicio', async () => {
    render(<GestionServicios />)
    await screen.findByText('Todavía no hay servicios agregados.')

    crearServicio('Consulta inicial', 20000)
    await screen.findByText('Consulta inicial - $20000')

    fireEvent.click(screen.getByRole('button', { name: 'Editar' }))
    await screen.findByLabelText('Nuevo nombre')

    fireEvent.change(screen.getByLabelText('Nuevo nombre'), {
      target: { value: 'Consulta personalizada' }
    })
    fireEvent.change(screen.getByLabelText('Nuevo precio'), {
      target: { value: '25000' }
    })
    fireEvent.click(screen.getByRole('button', { name: 'Guardar cambios' }))

    expect(await screen.findByText('Consulta personalizada - $25000')).toBeTruthy()
    expect(screen.queryByText('Consulta inicial - $20000')).toBeNull()
    expect(screen.queryByRole('button', { name: 'Guardar cambios' })).toBeNull()
  })

  it('Cancela la edición sin guardar modificaciones', async () => {
    render(<GestionServicios />)
    await screen.findByText('Todavía no hay servicios agregados.')

    crearServicio('Consulta inicial', 20000)
    await screen.findByText('Consulta inicial - $20000')

    fireEvent.click(screen.getByRole('button', { name: 'Editar' }))
    await screen.findByLabelText('Nuevo nombre')

    fireEvent.change(screen.getByLabelText('Nuevo nombre'), {
      target: { value: 'Nombre cambiado' }
    })
    fireEvent.click(screen.getByRole('button', { name: 'Cancelar' }))

    expect(screen.getByText('Consulta inicial - $20000')).toBeTruthy()
    expect(screen.queryByText('Nombre cambiado - $20000')).toBeNull()
    expect(screen.queryByRole('button', { name: 'Guardar cambios' })).toBeNull()
  })

  it('Elimina un servicio de la lista', async () => {
    render(<GestionServicios />)
    await screen.findByText('Todavía no hay servicios agregados.')

    crearServicio('Consulta inicial', 20000)
    await screen.findByText('Consulta inicial - $20000')

    fireEvent.click(screen.getByRole('button', { name: 'Eliminar' }))

    expect(await screen.findByText('Todavía no hay servicios agregados.')).toBeTruthy()
    expect(screen.queryByText('Consulta inicial - $20000')).toBeNull()
  })

  it('Edita un servicio sin modificar otro', async () => {
    render(<GestionServicios />)
    await screen.findByText('Todavía no hay servicios agregados.')

    crearServicio('Consulta inicial', 20000)
    await screen.findByText('Consulta inicial - $20000')

    crearServicio('Plan deportivo', 32000)
    await screen.findByText('Plan deportivo - $32000')

    const filaConsulta = screen.getByText('Consulta inicial - $20000').closest('li')
    fireEvent.click(within(filaConsulta).getByRole('button', { name: 'Editar' }))
    await screen.findByLabelText('Nuevo nombre')

    fireEvent.change(screen.getByLabelText('Nuevo nombre'), {
      target: { value: 'Consulta mejorada' }
    })
    fireEvent.change(screen.getByLabelText('Nuevo precio'), {
      target: { value: '24000' }
    })
    fireEvent.click(screen.getByRole('button', { name: 'Guardar cambios' }))

    expect(await screen.findByText('Consulta mejorada - $24000')).toBeTruthy()
    expect(screen.getByText('Plan deportivo - $32000')).toBeTruthy()
  })

})
