import { hotelApi } from './hotel.api';

export interface ReservationCreateRequest {
    userId: string;
    catalogItemId: string;
    fechaCheckIn: string;
    fechaCheckOut: string;
}

export const createReservation = async (data: ReservationCreateRequest) => {
    const response = await hotelApi.post('/reservations', data);
    return response.data; // Retorna: { message, reservationId, montoTotal }
};

export const getMyReservations = async () => {
    const response = await hotelApi.get('/reservations/my-reservations');
    return response.data;
};