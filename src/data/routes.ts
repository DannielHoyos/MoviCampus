import type { Route } from '../types/route'

export const routes: Route[] = [
  {
    id: '1',
    code: 'MC-01',
    name: 'Portal Norte',
    origin: 'Universidad - Sede principal',
    destination: 'Portal Norte',
    transportType: 'Bus universitario',
    duration: 38,
    stops: [
      'Universidad - Sede principal',
      'Calle 72',
      'Calle 100',
      'Toberín',
      'Portal Norte',
    ],
    availableSeats: 12,
    isAvailable: true,
    isFavorite: true,
  },
  {
    id: '2',
    code: 'MC-02',
    name: 'Portal Suba',
    origin: 'Universidad - Sede principal',
    destination: 'Portal Suba',
    transportType: 'Bus universitario',
    duration: 45,
    stops: [
      'Universidad - Sede principal',
      'Portal Suba',
    ],
    availableSeats: 10,
    isAvailable: true,
    isFavorite: false,
  },
]