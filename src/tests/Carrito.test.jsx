
/**
 * @vitest-environment jsdom
 *
 * NUTRIVIDA - PRUEBAS DEL CARRITO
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
  within,
  cleanup
} from '@testing-library/react'

import { MemoryRouter } from 'react-router-dom'

import Carrito from '../pages/Carrito.jsx'
import { listarServicios } from '../services/servicioService.js'

// Simulamos la respuesta de Spring Boot para probar el carrito sin backend activo.
vi.mock('../services/servicioService.js', () => ({
  listarServicios: vi.fn()
}))

const serviciosMock = [
  { id: 3, nombre: 'Plan Integral Mensual', precio: 35000, activo: true },
  { id: 2, nombre: 'Consulta Nutricional Inicial', precio: 20000, activo: true },
  { id: 5, nombre: 'Plan Nutrición Deportiva', precio: 32000, activo: true }
]

async function mostrarCarrito() {
  render(
    <MemoryRouter>
      <Carrito />
    </MemoryRouter>
  )
  await screen.findByRole('heading', { name: 'Servicios disponibles' })
}

function buscarBotonAgregar(nombreServicio) {
  const titulo = screen.getByRole('heading', { name: 'Servicios disponibles' })
  const seccion = titulo.closest('section')
  const nombre = within(seccion).getByRole('heading', { name: nombreServicio })
  return within(nombre.closest('article')).getByRole('button', { name: 'Agregar' })
}

function buscarProductoEnCarrito(nombreServicio) {
  const titulo = screen.getByRole('heading', { name: 'Mi carrito' })
  const seccion = titulo.closest('section')
  const nombre = within(seccion).getByRole('heading', { name: nombreServicio })
  return nombre.closest('article')
}

beforeEach(() => {
  localStorage.clear()
  listarServicios.mockResolvedValue(serviciosMock)
})

afterEach(() => {
  cleanup()
  vi.clearAllMocks()
})

describe('Carrito de servicios NutriVida', () => {

  it('Muestra un mensaje cuando el carrito está vacío', async () => {
    await mostrarCarrito()
    expect(screen.getByText('Tu carrito está vacío.')).toBeTruthy()
  })

  it('Agrega un servicio con cantidad 1', async () => {
    await mostrarCarrito()
    fireEvent.click(buscarBotonAgregar('Plan Integral Mensual'))

    expect(screen.getByText('Servicios seleccionados: 1')).toBeTruthy()
    expect(screen.getByText('Total: $35.000')).toBeTruthy()
  })

  it('Aumenta la cantidad y actualiza el total', async () => {
    await mostrarCarrito()
    fireEvent.click(buscarBotonAgregar('Plan Integral Mensual'))
    fireEvent.click(screen.getByRole('button', { name: '+' }))

    expect(screen.getByText('Servicios seleccionados: 2')).toBeTruthy()
    expect(screen.getByText('Total: $70.000')).toBeTruthy()
  })

  it('Disminuye la cantidad sin bajar de 1', async () => {
    await mostrarCarrito()
    fireEvent.click(buscarBotonAgregar('Plan Integral Mensual'))
    fireEvent.click(screen.getByRole('button', { name: '+' }))

    const botonMenos = screen.getByRole('button', { name: '-' })
    fireEvent.click(botonMenos)

    expect(screen.getByText('Servicios seleccionados: 1')).toBeTruthy()
    expect(screen.getByText('Total: $35.000')).toBeTruthy()
    expect(botonMenos.disabled).toBe(true)
  })

  it('Calcula el total de dos servicios diferentes', async () => {
    await mostrarCarrito()
    fireEvent.click(buscarBotonAgregar('Plan Integral Mensual'))
    fireEvent.click(buscarBotonAgregar('Consulta Nutricional Inicial'))

    expect(screen.getByText('Servicios seleccionados: 2')).toBeTruthy()
    expect(screen.getByText('Total: $55.000')).toBeTruthy()
  })

  it('Elimina solamente el servicio seleccionado', async () => {
    await mostrarCarrito()
    fireEvent.click(buscarBotonAgregar('Plan Integral Mensual'))
    fireEvent.click(buscarBotonAgregar('Consulta Nutricional Inicial'))

    const producto = buscarProductoEnCarrito('Plan Integral Mensual')
    fireEvent.click(within(producto).getByRole('button', { name: 'Eliminar' }))

    expect(screen.getByText('Servicios seleccionados: 1')).toBeTruthy()
    expect(screen.getByText('Total: $20.000')).toBeTruthy()
  })

  it('Vacía todos los servicios del carrito', async () => {
    await mostrarCarrito()
    fireEvent.click(buscarBotonAgregar('Plan Integral Mensual'))
    fireEvent.click(screen.getByRole('button', { name: 'Vaciar carrito' }))

    expect(screen.getByText('Tu carrito está vacío.')).toBeTruthy()
  })

  it('Recupera un carrito almacenado en localStorage', async () => {
    localStorage.setItem(
      'nutrividaCarritoV2',
      JSON.stringify([{ id: 5, cantidad: 2 }])
    )

    await mostrarCarrito()

    expect(buscarProductoEnCarrito('Plan Nutrición Deportiva')).toBeTruthy()
    expect(screen.getByText('Servicios seleccionados: 2')).toBeTruthy()
    expect(screen.getByText('Total: $64.000')).toBeTruthy()
  })

  it('Guarda el servicio agregado en localStorage', async () => {
    await mostrarCarrito()
    fireEvent.click(buscarBotonAgregar('Plan Integral Mensual'))

    const guardado = JSON.parse(localStorage.getItem('nutrividaCarritoV2'))
    expect(guardado).toEqual([{ id: 3, cantidad: 1 }])
  })

})
