export interface ReservationCreateRequest {
    userId: string;
    catalogItemId: string;
    fechaCheckIn: string;
    fechaCheckOut: string;
}

export interface ReservationResponse {
    message: string;
    reservationId: string;
    montoTotal: number;
}

export interface Reservation {
    id: string;
    userId: string;
    catalogItemId: string;
    fechaCheckIn: string;
    fechaCheckOut: string;
    montoTotal: number;
    estadoTransaccion: string;
    createdDate: string;
}