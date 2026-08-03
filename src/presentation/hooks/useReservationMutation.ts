import { useState } from 'react';
import axios from 'axios';
import { createReservation } from '../../core/api/reservation.api';
import type { ReservationCreateRequest } from '../../core/models/reservation.model';

export const useReservationMutation = () => {
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const mutate = async (data: ReservationCreateRequest) => {
        try {
            setLoading(true);
            setError(null);
            const response = await createReservation(data);
            return response;
        } catch (err: unknown) {
            let message = 'Error al procesar la reservación.';
            if (axios.isAxiosError(err)) {
                message = err.response?.data?.message || message;
            }
            setError(message);
            throw err;
        } finally {
            setLoading(false);
        }
    };

    return {
        mutate,
        loading,
        error
    };
};