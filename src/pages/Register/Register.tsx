import { useState, type FormEvent } from 'react'
import Button from '../../components/Button/Button'
import './Register.css'

interface RegisterProps {
  onBack: () => void
  onRegistered: () => void
}

function Register({
  onBack,
  onRegistered,
}: RegisterProps) {
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (
      !fullName ||
      !email ||
      !password ||
      !confirmPassword
    ) {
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

    if (password !== confirmPassword) {
      setError('Las contraseñas no coinciden.')
      return
    }

    setError('')
    onRegistered()
  }

  return (
    <main className="register">
      <section className="register__card">
        <div className="register__brand">
          <div className="register__logo">MC</div>

          <div>
            <strong>MoviCampus</strong>
            <span>Transporte universitario</span>
          </div>
        </div>

        <div className="register__heading">
          <span className="register__eyebrow">
            Crear cuenta
          </span>

          <h1>Únete a MoviCampus</h1>

          <p>
            Registra tus datos para acceder a las funciones de
            transporte universitario.
          </p>
        </div>

         <form
  className="register__form"
  onSubmit={handleSubmit}
  noValidate
>
          <label>
            <span>Nombre completo</span>

            <input
              type="text"
              value={fullName}
              placeholder="Nombre y apellido"
              onChange={(event) =>
                setFullName(event.target.value)
              }
            />
          </label>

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
              placeholder="Mínimo 6 caracteres"
              onChange={(event) =>
                setPassword(event.target.value)
              }
            />
          </label>

          <label>
            <span>Confirmar contraseña</span>

            <input
              type="password"
              value={confirmPassword}
              placeholder="Repite la contraseña"
              onChange={(event) =>
                setConfirmPassword(event.target.value)
              }
            />
          </label>

          {error && (
            <p className="register__error">
              {error}
            </p>
          )}

          <Button type="submit">
            Crear cuenta
          </Button>

          <Button
            type="button"
            variant="outline"
            onClick={onBack}
          >
            ← Volver al inicio de sesión
          </Button>
        </form>

        <div className="register__demo">
          <strong>Modo demostración</strong>

          <span>
            El registro se valida localmente para el MVP
            frontend.
          </span>
        </div>
      </section>
    </main>
  )
}

export default Register