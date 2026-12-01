import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import Button from './Button'

describe('Button', () => {
  it('muestra el texto recibido', () => {
    render(<Button>Guardar</Button>)

    expect(
      screen.getByRole('button', {
        name: 'Guardar',
      }),
    ).toBeInTheDocument()
  })

  it('usa la variante indicada', () => {
    render(
      <Button variant="secondary">
        Continuar
      </Button>,
    )

    expect(
      screen.getByRole('button', {
        name: 'Continuar',
      }),
    ).toHaveClass('mc-button--secondary')
  })

  it('ejecuta la función al hacer clic', async () => {
    const user = userEvent.setup()
    const handleClick = vi.fn()

    render(
      <Button onClick={handleClick}>
        Continuar
      </Button>,
    )

    await user.click(
      screen.getByRole('button', {
        name: 'Continuar',
      }),
    )

    expect(handleClick).toHaveBeenCalledTimes(1)
  })

  it('puede estar deshabilitado', () => {
    render(
      <Button disabled>
        Guardar
      </Button>,
    )

    expect(
      screen.getByRole('button', {
        name: 'Guardar',
      }),
    ).toBeDisabled()
  })
})