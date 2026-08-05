import { hotelApi } from './hotel.api';
import { useAuthStore } from '../../presentation/stores/authStore';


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
    const token = (useAuthStore.getState() as { token?: string }).token;

    const response = await hotelApi.get('/reservations/my-reservations', {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
    return response.data;
};

export const getAllAdminReservations = async () => {
    // Tomamos el token directamente del store de Zustand
    const token = (useAuthStore.getState() as { token?: string }).token;
    
    const response = await hotelApi.get('/admin/reservations', {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
    return response.data;
};