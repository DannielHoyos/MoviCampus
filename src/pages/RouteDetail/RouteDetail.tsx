import Button from '../../components/Button/Button'
import { schedules } from '../../data/schedules'
import type { Route } from '../../types/route'
import './RouteDetail.css'

interface RouteDetailProps {
  route: Route
  onBack: () => void
  onFavorite: (route: Route) => void
}

function RouteDetail({
  route,
  onBack,
  onFavorite,
}: RouteDetailProps) {
  const routeSchedules = schedules.filter(
    (schedule) => schedule.routeId === route.id,
  )

  return (
    <div className="route-detail">
      <header className="route-detail__header">
        <div className="route-detail__brand">
          <div className="route-detail__logo">MC</div>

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

      <main className="route-detail__content">
        <section className="route-detail__intro">
          <span className="route-detail__eyebrow">
            Detalle de ruta
          </span>

          <div className="route-detail__title-row">
            <div>
              <span className="route-detail__code">
                {route.code}
              </span>

              <h1>{route.name}</h1>

              <p>
                {route.origin} → {route.destination}
              </p>
            </div>

            <span className="route-detail__status">
              {route.isAvailable
                ? 'Disponible'
                : 'No disponible'}
            </span>
          </div>
        </section>

        <section className="route-detail__summary">
          <article>
            <span>Duración</span>
            <strong>{route.duration} min</strong>
          </article>

          <article>
            <span>Cupos disponibles</span>
            <strong>{route.availableSeats}</strong>
          </article>

          <article>
            <span>Tipo de transporte</span>
            <strong>{route.transportType}</strong>
          </article>
        </section>

        <div className="route-detail__grid">
          <section className="route-detail__panel">
            <div className="route-detail__panel-heading">
              <span className="route-detail__eyebrow">
                Recorrido
              </span>

              <h2>Paradas de la ruta</h2>
            </div>

            <ol className="route-stops">
              {route.stops.map((stop, index) => (
                <li key={stop}>
                  <span className="route-stop__number">
                    {index + 1}
                  </span>

                  <div className="route-stop__content">
                    <strong>{stop}</strong>

                    {index === 0 && (
                      <span>Punto de salida</span>
                    )}

                    {index === route.stops.length - 1 && (
                      <span>Destino final</span>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section className="route-detail__panel">
            <div className="route-detail__panel-heading">
              <span className="route-detail__eyebrow">
                Horarios
              </span>

              <h2>Salidas disponibles</h2>
            </div>

            <div className="route-schedules">
              {routeSchedules.length > 0 ? (
                routeSchedules.map((schedule) => (
                  <div
                    key={schedule.id}
                    className="route-schedule"
                  >
                    <div>
                      <strong>
                        {schedule.departureTime}
                      </strong>

                      <span>
                        Salida desde {route.origin}
                      </span>
                    </div>

                    {schedule.isRecommended && (
                      <span className="route-schedule__badge">
                        Recomendado
                      </span>
                    )}
                  </div>
                ))
              ) : (
                <p className="route-schedules__empty">
                  No hay horarios disponibles para esta ruta.
                </p>
              )}
            </div>
          </section>
        </div>

        <section className="route-detail__action">
          <div>
            <strong>¿Quieres guardar esta ruta?</strong>

            <span>
              Puedes agregarla a tus favoritos para
              consultarla rápidamente.
            </span>
          </div>

          <Button
            variant="secondary"
            onClick={() => onFavorite(route)}
          >
            {route.isFavorite
              ? '♥ Quitar de favoritos'
              : '♡ Agregar a favoritos'}
          </Button>
        </section>
      </main>
    </div>
  )
}

export default RouteDetail