import { useState, type FormEvent } from 'react'
import Button from '../../components/Button/Button'
import './Login.css'

interface LoginProps {
    onLogin: () => void
    onRegister: () => void
    onAdminLogin: () => void
  }

  function Login({
    onLogin,
    onRegister,
    onAdminLogin,
  }: LoginProps) {

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (!email || !password) {
      setError('Completa todos los campos para continuar.')
      return
    }

    if (!email.includes('@')) {
      setError('Ingresa un correo electrónico válido.')
      return
    }

    if (password.length < 6) {
      setError(
        'La contraseña debe tener al menos 6 caracteres.',
      )
      return
    }

    setError('')
    onLogin()
  }

  return (
    <main className="login">
      <section className="login__card">
        <div className="login__brand">
          <div className="login__logo">MC</div>

          <div>
            <strong>MoviCampus</strong>
            <span>Transporte universitario</span>
          </div>
        </div>

        <div className="login__heading">
          <span className="login__eyebrow">
            Acceso al sistema
          </span>

          <h1>Bienvenido a MoviCampus</h1>

          <p>
            Ingresa para consultar tus rutas y horarios de
            transporte universitario.
          </p>
        </div>

        <form
          className="login__form"
          onSubmit={handleSubmit}
        >
          <label>
            <span>Correo electrónico</span>

            <input
              type="email"
              value={email}
              placeholder="estudiante@universidad.edu.co"
              onChange={(event) =>
                setEmail(event.target.value)
              }
            />
          </label>

          <label>
            <span>Contraseña</span>

            <input
              type="password"
              value={password}
              placeholder="Ingresa tu contraseña"
              onChange={(event) =>
                setPassword(event.target.value)
              }
            />
          </label>

          {error && (
            <p className="login__error">
              {error}
            </p>
          )}

          <Button type="submit">
            Ingresar
          </Button>

          <Button
            type="button"
            variant="outline"
            onClick={onRegister}
          >
            Crear una cuenta
          </Button>

          <Button
  type="button"
  variant="outline"
  onClick={onAdminLogin}
>
  Acceso administrador
</Button>
        </form>

        <div className="login__demo">
          <strong>Modo demostración</strong>

          <span>
            Este acceso utiliza validación local para el
            prototipo frontend.
          </span>
        </div>
      </section>
    </main>
  )
}

export default Login