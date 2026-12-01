import type { Route } from '../../types/route'
import Button from '../Button/Button'
import '../../styles/route-card.css'

interface RouteCardProps {
  route: Route
  onSelect?: (route: Route) => void
  onFavorite?: (route: Route) => void
}

function RouteCard({
  route,
  onSelect,
  onFavorite,
}: RouteCardProps) {
  return (
    <article className="route-card">
      <div className="route-card__header">
        <div>
          <span className="route-card__code">{route.code}</span>
          <h2>{route.name}</h2>
        </div>

        <button
          type="button"
          className={`favorite-button ${
            route.isFavorite ? 'favorite-button--active' : ''
          }`}
          onClick={() => onFavorite?.(route)}
          aria-label={
            route.isFavorite
              ? `Quitar ${route.name} de favoritos`
              : `Guardar ${route.name} de favoritos`
          }
        >
          {route.isFavorite ? '♥' : '♡'}
        </button>
      </div>

      <div className="route-card__path">
        <span>{route.origin}</span>
        <span>→</span>
        <strong>{route.destination}</strong>
      </div>

      <div className="route-card__details">
        <span>{route.duration} min</span>
        <span>{route.availableSeats} cupos</span>
        <span>{route.transportType}</span>
      </div>

      <div className="route-card__footer">
        <span
          className={
            route.isAvailable
              ? 'route-status route-status--available'
              : 'route-status'
          }
        >
          {route.isAvailable ? 'Disponible' : 'No disponible'}
        </span>

        <Button
          variant="primary"
          onClick={() => onSelect?.(route)}
        >
          Ver ruta
        </Button>
      </div>
    </article>
  )
}

export default RouteCard