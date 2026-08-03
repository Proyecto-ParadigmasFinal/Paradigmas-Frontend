import { hotelApi } from './hotel.api';
import type { ReservationPaymentData } from '../models/payment.model';

export const createPayPalOrder = async (datosReserva: ReservationPaymentData) => {
    const response = await hotelApi.post('/paypal/create-order', datosReserva);
    return response.data;
};

export const capturePayPalOrder = async (orderId: string) => {
    const response = await hotelApi.post(`/paypal/capture-order/${orderId}`);
    return response.data;
};