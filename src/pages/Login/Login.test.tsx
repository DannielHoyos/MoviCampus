import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import Login from './Login'

describe('Login', () => {
  it('muestra los campos principales y los botones', () => {
    render(
      <Login
        onLogin={vi.fn()}
        onRegister={vi.fn()}
        onAdminLogin={vi.fn()}
      />,
    )

    expect(
      screen.getByLabelText('Correo electrónico'),
    ).toBeInTheDocument()

    expect(
      screen.getByLabelText('Contraseña'),
    ).toBeInTheDocument()

    expect(
      screen.getByRole('button', {
        name: 'Ingresar',
      }),
    ).toBeInTheDocument()

    expect(
      screen.getByRole('button', {
        name: 'Crear una cuenta',
      }),
    ).toBeInTheDocument()

    expect(
      screen.getByRole('button', {
        name: 'Acceso administrador',
      }),
    ).toBeInTheDocument()
  })

  it('muestra un error si se envía vacío', async () => {
    const user = userEvent.setup()

    render(
      <Login
        onLogin={vi.fn()}
        onRegister={vi.fn()}
        onAdminLogin={vi.fn()}
      />,
    )

    await user.click(
      screen.getByRole('button', {
        name: 'Ingresar',
      }),
    )

    expect(
      screen.getByText(
        'Completa todos los campos para continuar.',
      ),
    ).toBeInTheDocument()
  })

  it('permite ingresar con datos válidos', async () => {
    const user = userEvent.setup()
    const onLogin = vi.fn()

    render(
      <Login
        onLogin={onLogin}
        onRegister={vi.fn()}
        onAdminLogin={vi.fn()}
      />,
    )

    await user.type(
      screen.getByLabelText('Correo electrónico'),
      'estudiante@universidad.edu.co',
    )

    await user.type(
      screen.getByLabelText('Contraseña'),
      '123456',
    )

    await user.click(
      screen.getByRole('button', {
        name: 'Ingresar',
      }),
    )

    expect(onLogin).toHaveBeenCalledTimes(1)
  })

  it('permite acceder al registro', async () => {
    const user = userEvent.setup()
    const onRegister = vi.fn()

    render(
      <Login
        onLogin={vi.fn()}
        onRegister={onRegister}
        onAdminLogin={vi.fn()}
      />,
    )

    await user.click(
      screen.getByRole('button', {
        name: 'Crear una cuenta',
      }),
    )

    expect(onRegister).toHaveBeenCalledTimes(1)
  })

  it('permite acceder al panel administrativo', async () => {
    const user = userEvent.setup()
    const onAdminLogin = vi.fn()

    render(
      <Login
        onLogin={vi.fn()}
        onRegister={vi.fn()}
        onAdminLogin={onAdminLogin}
      />,
    )

    await user.click(
      screen.getByRole('button', {
        name: 'Acceso administrador',
      }),
    )

    expect(onAdminLogin).toHaveBeenCalledTimes(1)
  })
})