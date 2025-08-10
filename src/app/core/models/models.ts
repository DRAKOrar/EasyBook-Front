export type Room = {
  id?: number; roomNumber: string; type: string; status: string; pricePerNight?: number;
};

export type Guest = {
  id?: number; fullName: string; documentId: string; email: string; phoneNumber?: string; address?: string;
};

export type Reservation = {
  id?: number; guestId: number; roomId: number; checkInDate: string; checkOutDate: string; status?: string; totalAmount?: number;
};

export type CleaningTask = {
  id?: number; roomId: number; assignedToUserId?: number; assignedAt?: string; status?: string;
};

export type Incident = {
  id?: number; occurredAt?: string; reportedByUserId?: number; location: string; description: string;
  assignedToUserId?: number; status?: string;
};

export type ChartPoint = { date: string; value: number; }

export type DashboardMetrics = {
  totalReservationsInRange: number;
  checkinsInRange: number;
  checkoutsInRange: number;
  reservationsByStatus: Record<string, number>;
  averageNightsPerReservation: number;
  totalRooms: number;
  occupancyRate: number;
  occupancyDaily: ChartPoint[];
  cleaningTasksTotal: number;
  cleaningTasksCompleted: number;
  cleaningCompletionRate: number;
  incidentsTotal: number;
  incidentsResolved: number;
  incidentsResolutionRate: number;
  estimatedRevenue?: number;
  adr?: number;
  revpar?: number;
};
