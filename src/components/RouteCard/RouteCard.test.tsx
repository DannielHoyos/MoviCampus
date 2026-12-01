import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import RouteCard from './RouteCard'
import type { Route } from '../../types/route'

const route: Route = {
  id: '1',
  code: 'MC-01',
  name: 'Portal Norte',
  origin: 'Universidad - Sede principal',
  destination: 'Portal Norte',
  transportType: 'Bus universitario',
  duration: 38,
  stops: [
    'Universidad - Sede principal',
    'Calle 72',
    'Calle 100',
    'Toberín',
    'Portal Norte',
  ],
  availableSeats: 12,
  isAvailable: true,
  isFavorite: false,
}

describe('RouteCard', () => {
  it('muestra la información principal de la ruta', () => {
    render(<RouteCard route={route} />)

    expect(
      screen.getByText('MC-01'),
    ).toBeInTheDocument()

    expect(
      screen.getByRole('heading', {
        name: 'Portal Norte',
      }),
    ).toBeInTheDocument()

    expect(
      screen.getByText(
        'Universidad - Sede principal',
      ),
    ).toBeInTheDocument()

    expect(
      screen.getByText('12 cupos'),
    ).toBeInTheDocument()

    expect(
      screen.getByText('Bus universitario'),
    ).toBeInTheDocument()

    expect(
      screen.getByText('Disponible'),
    ).toBeInTheDocument()
  })

  it('ejecuta la función al seleccionar la ruta', async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()

    render(
      <RouteCard
        route={route}
        onSelect={onSelect}
      />,
    )

    await user.click(
      screen.getByRole('button', {
        name: 'Ver ruta',
      }),
    )

    expect(onSelect).toHaveBeenCalledTimes(1)
    expect(onSelect).toHaveBeenCalledWith(route)
  })

  it('ejecuta la función para agregar la ruta a favoritos', async () => {
    const user = userEvent.setup()
    const onFavorite = vi.fn()

    render(
      <RouteCard
        route={route}
        onFavorite={onFavorite}
      />,
    )

    await user.click(
      screen.getByRole('button', {
        name: 'Guardar Portal Norte de favoritos',
      }),
    )

    expect(onFavorite).toHaveBeenCalledTimes(1)
    expect(onFavorite).toHaveBeenCalledWith(route)
  })

  it('indica cuando una ruta ya está en favoritos', () => {
    render(
      <RouteCard
        route={{
          ...route,
          isFavorite: true,
        }}
      />,
    )

    expect(
      screen.getByRole('button', {
        name: 'Quitar Portal Norte de favoritos',
      }),
    ).toBeInTheDocument()
  })
})