import type { Schedule } from '../types/schedule'

export const schedules: Schedule[] = [
  {
    id: 'schedule-1',
    routeId: '1',
    departureTime: '12:15 p. m.',
    isRecommended: false,
  },
  {
    id: 'schedule-2',
    routeId: '1',
    departureTime: '4:20 p. m.',
    isRecommended: true,
  },
  {
    id: 'schedule-3',
    routeId: '1',
    departureTime: '6:10 p. m.',
    isRecommended: false,
  },
  {
    id: 'schedule-4',
    routeId: '2',
    departureTime: '5:30 p. m.',
    isRecommended: true,
  },
]