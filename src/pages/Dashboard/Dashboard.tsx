import { useState } from 'react'
import Button from '../../components/Button/Button'
import RouteCard from '../../components/RouteCard/RouteCard'
import { routes } from '../../data/routes'
import { schedules } from '../../data/schedules'
import RouteDetail from '../RouteDetail/RouteDetail'
import type { Route, TransportType } from '../../types/route'
import './Dashboard.css'

interface DashboardProps {
  onViewSchedules: () => void
}

function Dashboard({ onViewSchedules }: DashboardProps) {
  const [origin, setOrigin] = useState('')
  const [destination, setDestination] = useState('')
  const [transportType, setTransportType] =
    useState<TransportType | 'all'>('all')
  const [onlyAvailable, setOnlyAvailable] =
    useState(false)

  const [routeList, setRouteList] =
    useState<Route[]>(routes)

  const [filteredRoutes, setFilteredRoutes] =
    useState<Route[]>(routes)

  const [selectedRoute, setSelectedRoute] =
    useState<Route | null>(null)

  const origins = routeList
    .map((route) => route.origin)
    .filter(
      (item, index, array) =>
        array.indexOf(item) === index,
    )

  const destinations = routeList
    .map((route) => route.destination)
    .filter(
      (item, index, array) =>
        array.indexOf(item) === index,
    )

    const transportTypes = routeList
    .map((route) => route.transportType)
    .filter(
      (item, index, array) =>
        array.indexOf(item) === index,
    )

  const handleSearch = () => {
    const results = routeList.filter((route) => {
      const matchesOrigin =
        !origin || route.origin === origin

      const matchesDestination =
        !destination ||
        route.destination === destination

      const matchesTransport =
        transportType === 'all' ||
        route.transportType === transportType

      const matchesAvailability =
        !onlyAvailable || route.isAvailable

      return (
        matchesOrigin &&
        matchesDestination &&
        matchesTransport &&
        matchesAvailability
      )
    })

    setFilteredRoutes(results)
  }

  const handleClearSearch = () => {
    setOrigin('')
    setDestination('')
    setTransportType('all')
    setOnlyAvailable(false)
    setFilteredRoutes(routeList)
  }

  const handleFavorite = (routeToUpdate: Route) => {
    const updatedRoutes = routeList.map((route) =>
      route.id === routeToUpdate.id
        ? {
            ...route,
            isFavorite: !route.isFavorite,
          }
        : route,
    )

    setRouteList(updatedRoutes)

    setFilteredRoutes((currentRoutes) =>
      currentRoutes.map((route) =>
        route.id === routeToUpdate.id
          ? {
              ...route,
              isFavorite: !route.isFavorite,
            }
          : route,
      ),
    )

    if (selectedRoute?.id === routeToUpdate.id) {
      const updatedRoute = updatedRoutes.find(
        (route) => route.id === routeToUpdate.id,
      )

      if (updatedRoute) {
        setSelectedRoute(updatedRoute)
      }
    }
  }

  const favoriteRoutes = routeList.filter(
    (route) => route.isFavorite,
  )

  const recommendedSchedules = schedules.filter(
    (schedule) => schedule.isRecommended,
  )

  if (selectedRoute) {
    return (
      <RouteDetail
        route={selectedRoute}
        onBack={() => setSelectedRoute(null)}
        onFavorite={handleFavorite}
      />
    )
  }

  return (
    <div className="dashboard">
      <header className="dashboard__header">
        <div className="dashboard__brand">
          <div className="dashboard__logo">MC</div>

          <div>
            <strong>MoviCampus</strong>
            <span>Transporte universitario</span>
          </div>
        </div>

        <div className="dashboard__user">
          <div className="dashboard__avatar">DH</div>

          <div className="dashboard__user-info">
            <strong>Daniel</strong>
            <span>Estudiante</span>
          </div>
        </div>
      </header>

      <main className="dashboard__content">
        <section className="dashboard__welcome">
          <div>
            <span className="dashboard__eyebrow">
              Panel principal
            </span>

            <h1>¡Hola, Daniel!</h1>

            <p>
              Encuentra rápidamente una alternativa de
              transporte para tu recorrido.
            </p>
          </div>
        </section>

        <section className="search-panel">
          <div className="search-panel__heading">
            <div>
              <span className="search-panel__eyebrow">
                Buscar transporte
              </span>

              <h2>¿A dónde necesitas llegar?</h2>
            </div>
          </div>

          <div className="search-panel__form">
            <label>
              <span>Origen</span>

              <select
                value={origin}
                onChange={(event) =>
                  setOrigin(event.target.value)
                }
              >
                <option value="">
                  Selecciona un origen
                </option>

                {origins.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>

            <label>
              <span>Destino</span>

              <select
                value={destination}
                onChange={(event) =>
                  setDestination(event.target.value)
                }
              >
                <option value="">
                  Selecciona un destino
                </option>

                {destinations.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>

            <label>
              <span>Tipo de transporte</span>

              <select
                value={transportType}
                onChange={(event) =>
                  setTransportType(
                    event.target.value as
                      | TransportType
                      | 'all',
                  )
                }
              >
                <option value="all">
                  Todos
                </option>

                {transportTypes.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>

            <label className="search-panel__checkbox">
              <input
                type="checkbox"
                checked={onlyAvailable}
                onChange={(event) =>
                  setOnlyAvailable(
                    event.target.checked,
                  )
                }
              />

              <span>
                Mostrar solo rutas disponibles
              </span>
            </label>

            <div className="search-panel__actions">
              <Button onClick={handleSearch}>
                Buscar rutas
              </Button>

              <Button
                variant="outline"
                onClick={handleClearSearch}
              >
                Limpiar
              </Button>
            </div>
          </div>
        </section>

        <section className="dashboard__stats">
          <article className="stat-card">
            <span className="stat-card__label">
              Rutas disponibles
            </span>

            <strong>{routeList.length}</strong>

            <span>Alternativas activas</span>
          </article>

          <article className="stat-card">
            <span className="stat-card__label">
              Favoritos
            </span>

            <strong>{favoriteRoutes.length}</strong>

            <span>Rutas guardadas</span>
          </article>

          <article className="stat-card">
            <span className="stat-card__label">
              Próximos horarios
            </span>

            <strong>
              {recommendedSchedules.length}
            </strong>

            <span>Horarios recomendados</span>
          </article>
        </section>

        <section className="dashboard__section">
          <div className="dashboard__section-heading">
            <div>
              <span className="dashboard__eyebrow">
                Resultados
              </span>

              <h2>Rutas disponibles</h2>
            </div>

            <span className="dashboard__result-count">
              {filteredRoutes.length} resultado
              {filteredRoutes.length !== 1
                ? 's'
                : ''}
            </span>
          </div>

          {filteredRoutes.length > 0 ? (
            <div className="dashboard__routes">
              {filteredRoutes.map((route) => (
                <RouteCard
                  key={route.id}
                  route={route}
                  onSelect={(selected) =>
                    setSelectedRoute(selected)
                  }
                  onFavorite={handleFavorite}
                />
              ))}
            </div>
          ) : (
            <div className="dashboard__empty">
              <h3>
                No encontramos rutas
              </h3>

              <p>
                Prueba cambiando los filtros
                seleccionados.
              </p>

              <Button
                variant="outline"
                onClick={handleClearSearch}
              >
                Limpiar filtros
              </Button>
            </div>
          )}
        </section>

        <section className="dashboard__bottom-grid">
          <article className="dashboard-panel">
            <div className="dashboard-panel__heading">
              <div>
                <span className="dashboard__eyebrow">
                  Favoritos
                </span>

                <h2>Mis rutas</h2>
              </div>
            </div>

            {favoriteRoutes.length > 0 ? (
              favoriteRoutes.map((route) => (
                <div
                  key={route.id}
                  className="favorite-route"
                >
                  <div>
                    <strong>{route.name}</strong>

                    <span>
                      {route.origin} →{' '}
                      {route.destination}
                    </span>
                  </div>

                  <span className="favorite-route__icon">
                    ♥
                  </span>
                </div>
              ))
            ) : (
              <p>
                Todavía no tienes rutas guardadas
                en favoritos.
              </p>
            )}
          </article>

          <article className="dashboard-panel">
            <div className="dashboard-panel__heading">
              <div>
                <span className="dashboard__eyebrow">
                  Horarios
                </span>

                <h2>Próximas salidas</h2>
              </div>

              <Button
                variant="outline"
                onClick={onViewSchedules}
              >
                Consultar horarios
              </Button>
            </div>

            <div className="schedule-list">
              {recommendedSchedules.map(
                (schedule) => {
                  const route = routeList.find(
                    (item) =>
                      item.id === schedule.routeId,
                  )

                  if (!route) {
                    return null
                  }

                  return (
                    <div
                      key={schedule.id}
                      className="schedule-item"
                    >
                      <div>
                        <strong>
                          {schedule.departureTime}
                        </strong>

                        <span>
                          {route.name}
                        </span>
                      </div>

                      <span className="schedule-item__badge">
                        Recomendado
                      </span>
                    </div>
                  )
                },
              )}
            </div>
          </article>
        </section>
      </main>
    </div>
  )
}

export default Dashboard