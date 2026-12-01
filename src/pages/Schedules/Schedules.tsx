import { useState } from 'react'
import Button from '../../components/Button/Button'
import { routes } from '../../data/routes'
import { schedules } from '../../data/schedules'
import './Schedules.css'

interface SchedulesProps {
  onBack: () => void
}

function Schedules({ onBack }: SchedulesProps) {
  const [selectedRouteId, setSelectedRouteId] = useState('all')

  const filteredSchedules =
    selectedRouteId === 'all'
      ? schedules
      : schedules.filter(
          (schedule) => schedule.routeId === selectedRouteId,
        )

  return (
    <div className="schedules">
      <header className="schedules__header">
        <div className="schedules__brand">
          <div className="schedules__logo">MC</div>

          <div>
            <strong>MoviCampus</strong>
            <span>Transporte universitario</span>
          </div>
        </div>

        <Button
          variant="outline"
          onClick={onBack}
        >
          ← Volver
        </Button>
      </header>

      <main className="schedules__content">
        <section className="schedules__intro">
          <span className="schedules__eyebrow">
            Consulta de horarios
          </span>

          <h1>Horarios de transporte</h1>

          <p>
            Consulta las horas de salida disponibles para cada
            ruta de MoviCampus.
          </p>
        </section>

        <section className="schedules__filter">
          <label htmlFor="route-filter">
            Filtrar por ruta
          </label>

          <select
            id="route-filter"
            value={selectedRouteId}
            onChange={(event) =>
              setSelectedRouteId(event.target.value)
            }
          >
            <option value="all">
              Todas las rutas
            </option>

            {routes.map((route) => (
              <option key={route.id} value={route.id}>
                {route.code} - {route.name}
              </option>
            ))}
          </select>
        </section>

        <section className="schedules__list">
          {filteredSchedules.length > 0 ? (
            filteredSchedules.map((schedule) => {
              const route = routes.find(
                (item) => item.id === schedule.routeId,
              )

              if (!route) {
                return null
              }

              return (
                <article
                  key={schedule.id}
                  className="schedule-card"
                >
                  <div className="schedule-card__time">
                    <span>Hora de salida</span>

                    <strong>
                      {schedule.departureTime}
                    </strong>
                  </div>

                  <div className="schedule-card__route">
                    <span className="schedule-card__code">
                      {route.code}
                    </span>

                    <h2>{route.name}</h2>

                    <p>
                      {route.origin} → {route.destination}
                    </p>
                  </div>

                  <div className="schedule-card__meta">
                    {schedule.isRecommended && (
                      <span className="schedule-card__badge">
                        Recomendado
                      </span>
                    )}

                    <span>
                      {route.transportType}
                    </span>
                  </div>
                </article>
              )
            })
          ) : (
            <div className="schedules__empty">
              <h2>No hay horarios disponibles</h2>

              <p>
                No encontramos horarios para la ruta
                seleccionada.
              </p>
            </div>
          )}
        </section>
      </main>
    </div>
  )
}

export default Schedules