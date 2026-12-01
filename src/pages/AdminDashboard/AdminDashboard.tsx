import { useState, type FormEvent } from 'react'
import Button from '../../components/Button/Button'
import { routes } from '../../data/routes'
import { schedules } from '../../data/schedules'
import type { Route, TransportType } from '../../types/route'
import type { Schedule } from '../../types/schedule'
import './AdminDashboard.css'

interface AdminDashboardProps {
  onLogout: () => void
  onBack: () => void
}

interface RouteForm {
  name: string
  origin: string
  destination: string
  transportType: TransportType
  duration: string
  availableSeats: string
  stops: string
}

interface ScheduleForm {
  routeId: string
  departureTime: string
  isRecommended: boolean
}

const emptyRouteForm: RouteForm = {
  name: '',
  origin: '',
  destination: '',
  transportType: 'Bus universitario',
  duration: '',
  availableSeats: '',
  stops: '',
}

const emptyScheduleForm: ScheduleForm = {
  routeId: '',
  departureTime: '',
  isRecommended: false,
}

function AdminDashboard({
  onLogout,
  onBack,
}: AdminDashboardProps) {
  const [routeList, setRouteList] = useState<Route[]>(routes)
  const [scheduleList, setScheduleList] =
    useState<Schedule[]>(schedules)

  const [routeForm, setRouteForm] =
    useState<RouteForm>(emptyRouteForm)

  const [scheduleForm, setScheduleForm] =
    useState<ScheduleForm>(emptyScheduleForm)

  const [editingRouteId, setEditingRouteId] =
    useState<string | null>(null)

  const [routeError, setRouteError] = useState('')
  const [scheduleError, setScheduleError] = useState('')

  const handleRouteSubmit = (
    event: FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault()
    setRouteError('')

    if (
      !routeForm.name ||
      !routeForm.origin ||
      !routeForm.destination ||
      !routeForm.duration ||
      !routeForm.availableSeats ||
      !routeForm.stops
    ) {
      setRouteError(
        'Completa todos los campos de la ruta.',
      )
      return
    }

    const duration = Number(routeForm.duration)
    const availableSeats = Number(
      routeForm.availableSeats,
    )

    if (duration <= 0 || availableSeats < 0) {
      setRouteError(
        'La duración y los cupos deben tener valores válidos.',
      )
      return
    }

    const stops = routeForm.stops
      .split(',')
      .map((stop) => stop.trim())
      .filter((stop) => stop.length > 0)

    if (stops.length < 2) {
      setRouteError(
        'Debes ingresar al menos dos paradas.',
      )
      return
    }

    if (editingRouteId) {
      setRouteList((currentRoutes) =>
        currentRoutes.map((route) =>
          route.id === editingRouteId
            ? {
                ...route,
                name: routeForm.name,
                origin: routeForm.origin,
                destination: routeForm.destination,
                transportType:
                  routeForm.transportType,
                duration,
                availableSeats,
                stops,
              }
            : route,
        ),
      )

      setEditingRouteId(null)
    } else {
      const nextCodeNumber =
        routeList.length + 1

      const newRoute: Route = {
        id: `route-${Date.now()}`,
        code: `MC-${String(nextCodeNumber).padStart(2, '0')}`,
        name: routeForm.name,
        origin: routeForm.origin,
        destination: routeForm.destination,
        transportType: routeForm.transportType,
        duration,
        availableSeats,
        stops,
        isAvailable: true,
        isFavorite: false,
      }

      setRouteList((currentRoutes) => [
        ...currentRoutes,
        newRoute,
      ])
    }

    setRouteForm(emptyRouteForm)
  }

  const handleEditRoute = (route: Route) => {
    setEditingRouteId(route.id)

    setRouteForm({
      name: route.name,
      origin: route.origin,
      destination: route.destination,
      transportType: route.transportType,
      duration: String(route.duration),
      availableSeats: String(route.availableSeats),
      stops: route.stops.join(', '),
    })

    setRouteError('')
  }

  const handleCancelEdit = () => {
    setEditingRouteId(null)
    setRouteForm(emptyRouteForm)
    setRouteError('')
  }

  const handleToggleAvailability = (
    routeId: string,
  ) => {
    setRouteList((currentRoutes) =>
      currentRoutes.map((route) =>
        route.id === routeId
          ? {
              ...route,
              isAvailable: !route.isAvailable,
            }
          : route,
      ),
    )
  }

  const handleDeleteRoute = (routeId: string) => {
    setRouteList((currentRoutes) =>
      currentRoutes.filter(
        (route) => route.id !== routeId,
      ),
    )

    setScheduleList((currentSchedules) =>
      currentSchedules.filter(
        (schedule) => schedule.routeId !== routeId,
      ),
    )

    if (editingRouteId === routeId) {
      handleCancelEdit()
    }
  }

  const handleScheduleSubmit = (
    event: FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault()
    setScheduleError('')

    if (
      !scheduleForm.routeId ||
      !scheduleForm.departureTime
    ) {
      setScheduleError(
        'Selecciona una ruta e ingresa la hora de salida.',
      )
      return
    }

    const newSchedule: Schedule = {
      id: `schedule-${Date.now()}`,
      routeId: scheduleForm.routeId,
      departureTime: scheduleForm.departureTime,
      isRecommended: scheduleForm.isRecommended,
    }

    setScheduleList((currentSchedules) => [
      ...currentSchedules,
      newSchedule,
    ])

    setScheduleForm(emptyScheduleForm)
  }

  const handleDeleteSchedule = (
    scheduleId: string,
  ) => {
    setScheduleList((currentSchedules) =>
      currentSchedules.filter(
        (schedule) => schedule.id !== scheduleId,
      ),
    )
  }

  return (
    <div className="admin-dashboard">
      <header className="admin-dashboard__header">
        <div className="admin-dashboard__brand">
          <div className="admin-dashboard__logo">
            MC
          </div>

          <div>
            <strong>MoviCampus</strong>
            <span>Panel de administración</span>
          </div>
        </div>

        <div className="admin-dashboard__header-actions">
          <Button
            variant="outline"
            onClick={onBack}
          >
            Vista estudiante
          </Button>

          <Button
            variant="outline"
            onClick={onLogout}
          >
            Cerrar sesión
          </Button>
        </div>
      </header>

      <main className="admin-dashboard__content">
        <section className="admin-dashboard__welcome">
          <span className="admin-dashboard__eyebrow">
            Administración
          </span>

          <h1>Gestionar rutas y horarios</h1>

          <p>
            Administra la información de transporte que
            estará disponible para los estudiantes.
          </p>
        </section>

        <section className="admin-dashboard__stats">
          <article>
            <span>Rutas</span>
            <strong>{routeList.length}</strong>
          </article>

          <article>
            <span>Rutas activas</span>
            <strong>
              {
                routeList.filter(
                  (route) => route.isAvailable,
                ).length
              }
            </strong>
          </article>

          <article>
            <span>Horarios</span>
            <strong>{scheduleList.length}</strong>
          </article>
        </section>

        <section className="admin-dashboard__grid">
          <article className="admin-panel">
            <div className="admin-panel__heading">
              <div>
                <span className="admin-dashboard__eyebrow">
                  {editingRouteId
                    ? 'Editar ruta'
                    : 'Nueva ruta'}
                </span>

                <h2>
                  {editingRouteId
                    ? 'Actualizar información'
                    : 'Agregar ruta'}
                </h2>
              </div>
            </div>

            <form
              className="admin-form"
              onSubmit={handleRouteSubmit}
            >
              <label>
                <span>Nombre de la ruta</span>

                <input
                  type="text"
                  value={routeForm.name}
                  placeholder="Ej. Portal Norte"
                  onChange={(event) =>
                    setRouteForm({
                      ...routeForm,
                      name: event.target.value,
                    })
                  }
                />
              </label>

              <label>
                <span>Origen</span>

                <input
                  type="text"
                  value={routeForm.origin}
                  placeholder="Universidad - Sede principal"
                  onChange={(event) =>
                    setRouteForm({
                      ...routeForm,
                      origin: event.target.value,
                    })
                  }
                />
              </label>

              <label>
                <span>Destino</span>

                <input
                  type="text"
                  value={routeForm.destination}
                  placeholder="Portal Norte"
                  onChange={(event) =>
                    setRouteForm({
                      ...routeForm,
                      destination: event.target.value,
                    })
                  }
                />
              </label>

              <label>
                <span>Tipo de transporte</span>

                <select
                  value={routeForm.transportType}
                  onChange={(event) =>
                    setRouteForm({
                      ...routeForm,
                      transportType:
                        event.target.value as TransportType,
                    })
                  }
                >
                  <option value="Bus universitario">
                    Bus universitario
                  </option>

                  <option value="Ruta compartida">
                    Ruta compartida
                  </option>
                </select>
              </label>

              <div className="admin-form__row">
                <label>
                  <span>Duración (min)</span>

                  <input
                    type="number"
                    min="1"
                    value={routeForm.duration}
                    onChange={(event) =>
                      setRouteForm({
                        ...routeForm,
                        duration: event.target.value,
                      })
                    }
                  />
                </label>

                <label>
                  <span>Cupos</span>

                  <input
                    type="number"
                    min="0"
                    value={routeForm.availableSeats}
                    onChange={(event) =>
                      setRouteForm({
                        ...routeForm,
                        availableSeats:
                          event.target.value,
                      })
                    }
                  />
                </label>
              </div>

              <label>
                <span>
                  Paradas separadas por comas
                </span>

                <textarea
                  value={routeForm.stops}
                  placeholder="Universidad, Calle 72, Calle 100, Portal"
                  rows={3}
                  onChange={(event) =>
                    setRouteForm({
                      ...routeForm,
                      stops: event.target.value,
                    })
                  }
                />
              </label>

              {routeError && (
                <p className="admin-form__error">
                  {routeError}
                </p>
              )}

              <div className="admin-form__actions">
                <Button type="submit">
                  {editingRouteId
                    ? 'Actualizar ruta'
                    : 'Agregar ruta'}
                </Button>

                {editingRouteId && (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleCancelEdit}
                  >
                    Cancelar
                  </Button>
                )}
              </div>
            </form>
          </article>

          <article className="admin-panel">
            <div className="admin-panel__heading">
              <div>
                <span className="admin-dashboard__eyebrow">
                  Nuevo horario
                </span>

                <h2>Agregar horario</h2>
              </div>
            </div>

            <form
              className="admin-form"
              onSubmit={handleScheduleSubmit}
            >
              <label>
                <span>Ruta</span>

                <select
                  value={scheduleForm.routeId}
                  onChange={(event) =>
                    setScheduleForm({
                      ...scheduleForm,
                      routeId: event.target.value,
                    })
                  }
                >
                  <option value="">
                    Selecciona una ruta
                  </option>

                  {routeList.map((route) => (
                    <option
                      key={route.id}
                      value={route.id}
                    >
                      {route.code} - {route.name}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                <span>Hora de salida</span>

                <input
                  type="text"
                  value={scheduleForm.departureTime}
                  placeholder="Ej. 7:30 a. m."
                  onChange={(event) =>
                    setScheduleForm({
                      ...scheduleForm,
                      departureTime:
                        event.target.value,
                    })
                  }
                />
              </label>

              <label className="admin-checkbox">
                <input
                  type="checkbox"
                  checked={scheduleForm.isRecommended}
                  onChange={(event) =>
                    setScheduleForm({
                      ...scheduleForm,
                      isRecommended:
                        event.target.checked,
                    })
                  }
                />

                <span>Marcar como recomendado</span>
              </label>

              {scheduleError && (
                <p className="admin-form__error">
                  {scheduleError}
                </p>
              )}

              <Button type="submit">
                Agregar horario
              </Button>
            </form>
          </article>
        </section>

        <section className="admin-panel">
          <div className="admin-panel__heading">
            <div>
              <span className="admin-dashboard__eyebrow">
                Rutas registradas
              </span>

              <h2>Gestionar rutas</h2>
            </div>
          </div>

          <div className="admin-table">
            {routeList.map((route) => (
              <article
                key={route.id}
                className="admin-route"
              >
                <div className="admin-route__main">
                  <span className="admin-route__code">
                    {route.code}
                  </span>

                  <h3>{route.name}</h3>

                  <p>
                    {route.origin} →{' '}
                    {route.destination}
                  </p>
                </div>

                <div className="admin-route__meta">
                  <span>
                    {route.duration} min
                  </span>

                  <span>
                    {route.availableSeats} cupos
                  </span>

                  <span
                    className={
                      route.isAvailable
                        ? 'admin-status admin-status--active'
                        : 'admin-status'
                    }
                  >
                    {route.isAvailable
                      ? 'Activa'
                      : 'Inactiva'}
                  </span>
                </div>

                <div className="admin-route__actions">
                  <Button
                    variant="outline"
                    onClick={() =>
                      handleEditRoute(route)
                    }
                  >
                    Editar
                  </Button>

                  <Button
                    variant="secondary"
                    onClick={() =>
                      handleToggleAvailability(
                        route.id,
                      )
                    }
                  >
                    {route.isAvailable
                      ? 'Desactivar'
                      : 'Activar'}
                  </Button>

                  <Button
                    variant="outline"
                    onClick={() =>
                      handleDeleteRoute(
                        route.id,
                      )
                    }
                  >
                    Eliminar
                  </Button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="admin-panel">
          <div className="admin-panel__heading">
            <div>
              <span className="admin-dashboard__eyebrow">
                Horarios registrados
              </span>

              <h2>Gestionar horarios</h2>
            </div>
          </div>

          <div className="admin-table">
            {scheduleList.map((schedule) => {
              const route = routeList.find(
                (item) =>
                  item.id === schedule.routeId,
              )

              if (!route) {
                return null
              }

              return (
                <article
                  key={schedule.id}
                  className="admin-route"
                >
                  <div className="admin-route__main">
                    <span className="admin-route__code">
                      {route.code}
                    </span>

                    <h3>{route.name}</h3>

                    <p>
                      Salida: {schedule.departureTime}
                    </p>
                  </div>

                  <div className="admin-route__meta">
                    {schedule.isRecommended && (
                      <span className="admin-status admin-status--active">
                        Recomendado
                      </span>
                    )}
                  </div>

                  <div className="admin-route__actions">
                    <Button
                      variant="outline"
                      onClick={() =>
                        handleDeleteSchedule(
                          schedule.id,
                        )
                      }
                    >
                      Eliminar
                    </Button>
                  </div>
                </article>
              )
            })}
          </div>
        </section>
      </main>
    </div>
  )
}

export default AdminDashboard