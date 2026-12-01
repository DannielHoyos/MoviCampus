export type TransportType = 'Bus universitario' | 'Ruta compartida'

export interface Route {
  id: string
  code: string
  name: string
  origin: string
  destination: string
  transportType: TransportType
  duration: number
  stops: string[]
  availableSeats: number
  isAvailable: boolean
  isFavorite: boolean
}