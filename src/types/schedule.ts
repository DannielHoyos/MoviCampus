export interface Schedule {
    id: string
    routeId: string
    departureTime: string
    arrivalTime?: string
    isRecommended: boolean
  }