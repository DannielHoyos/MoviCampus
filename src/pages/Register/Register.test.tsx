import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import Register from './Register'

describe('Register', () => {
  it('muestra los campos y acciones principales', () => {
    render(
      <Register
        onBack={vi.fn()}
        onRegistered={vi.fn()}
      />,
    )

    expect(
      screen.getByLabelText('Nombre completo'),
    ).toBeInTheDocument()

    expect(
      screen.getByLabelText('Correo electrónico'),
    ).toBeInTheDocument()

    expect(
      screen.getByLabelText('Contraseña'),
    ).toBeInTheDocument()

    expect(
      screen.getByLabelText('Confirmar contraseña'),
    ).toBeInTheDocument()

    expect(
      screen.getByRole('button', {
        name: 'Crear cuenta',
      }),
    ).toBeInTheDocument()

    expect(
      screen.getByRole('button', {
        name: '← Volver al inicio de sesión',
      }),
    ).toBeInTheDocument()
  })

  it('muestra un error si se envía vacío', async () => {
    const user = userEvent.setup()

    render(
      <Register
        onBack={vi.fn()}
        onRegistered={vi.fn()}
      />,
    )

    await user.click(
      screen.getByRole('button', {
        name: 'Crear cuenta',
      }),
    )

    expect(
      screen.getByText(
        'Completa todos los campos para continuar.',
      ),
    ).toBeInTheDocument()
  })

  it('valida el correo electrónico', async () => {
    const user = userEvent.setup()

    render(
      <Register
        onBack={vi.fn()}
        onRegistered={vi.fn()}
      />,
    )

    await user.type(
      screen.getByLabelText('Nombre completo'),
      'Daniel Hoyos',
    )

    await user.type(
      screen.getByLabelText('Correo electrónico'),
      'correo-invalido',
    )

    await user.type(
      screen.getByLabelText('Contraseña'),
      '123456',
    )

    await user.type(
      screen.getByLabelText('Confirmar contraseña'),
      '123456',
    )

    await user.click(
      screen.getByRole('button', {
        name: 'Crear cuenta',
      }),
    )

    expect(
      screen.getByText(
        'Ingresa un correo electrónico válido.',
      ),
    ).toBeInTheDocument()
  })

  it('valida que las contraseñas coincidan', async () => {
    const user = userEvent.setup()

    render(
      <Register
        onBack={vi.fn()}
        onRegistered={vi.fn()}
      />,
    )

    await user.type(
      screen.getByLabelText('Nombre completo'),
      'Daniel Hoyos',
    )

    await user.type(
      screen.getByLabelText('Correo electrónico'),
      'daniel@universidad.edu.co',
    )

    await user.type(
      screen.getByLabelText('Contraseña'),
      '123456',
    )

    await user.type(
      screen.getByLabelText('Confirmar contraseña'),
      '654321',
    )

    await user.click(
      screen.getByRole('button', {
        name: 'Crear cuenta',
      }),
    )

    expect(
      screen.getByText(
        'Las contraseñas no coinciden.',
      ),
    ).toBeInTheDocument()
  })

  it('permite registrar un usuario con datos válidos', async () => {
    const user = userEvent.setup()
    const onRegistered = vi.fn()

    render(
      <Register
        onBack={vi.fn()}
        onRegistered={onRegistered}
      />,
    )

    await user.type(
      screen.getByLabelText('Nombre completo'),
      'Daniel Hoyos',
    )

    await user.type(
      screen.getByLabelText('Correo electrónico'),
      'daniel@universidad.edu.co',
    )

    await user.type(
      screen.getByLabelText('Contraseña'),
      '123456',
    )

    await user.type(
      screen.getByLabelText('Confirmar contraseña'),
      '123456',
    )

    await user.click(
      screen.getByRole('button', {
        name: 'Crear cuenta',
      }),
    )

    expect(onRegistered).toHaveBeenCalledTimes(1)
  })
})