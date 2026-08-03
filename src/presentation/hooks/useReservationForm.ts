import { useState, useEffect } from 'react';
import { createReservation } from '../../core/api/reservation.api';
import { useAuthStore } from '../../presentation/stores/authStore';
import type { Room } from '../../core/models/room.model';
import { isAxiosError } from 'axios';


export const useReservationForm = (room: Room | null) => {
    const authStore = useAuthStore() as { user?: { id: string }, id?: string, userId?: string };
    const userId = authStore.user?.id || authStore.id || authStore.userId;

    const [fechaCheckIn, setFechaCheckIn] = useState<string>('');
    const [fechaCheckOut, setFechaCheckOut] = useState<string>('');
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!room) {
            setFechaCheckIn('');
            setFechaCheckOut('');
            setError(null);
        }
    }, [room]);

    const generarReservaPendiente = async () => {
        setError(null);
        
        if (!userId) {
            setError('Debes iniciar sesión para reservar.');
            return null;
        }

        if (!room) return null;
        
        if (new Date(fechaCheckIn) >= new Date(fechaCheckOut)) {
            setError('La fecha de salida debe ser posterior a la de entrada.');
            return null;
        }

        setLoading(true);

        try {
            const response = await createReservation({
                userId: userId, 
                catalogItemId: room.id,
                fechaCheckIn: fechaCheckIn,
                fechaCheckOut: fechaCheckOut
            });

            setLoading(false);
            return response; 
            
        } catch (err: unknown) {
            if (isAxiosError(err)) {
                setError(err.response?.data?.message || 'Error al procesar la reserva.');
            } else {
                setError('Ocurrió un error inesperado.');
            }
            setLoading(false);
            return null;
        }
    };

    return {
        fechaCheckIn, setFechaCheckIn,
        fechaCheckOut, setFechaCheckOut,
        loading, error,
        generarReservaPendiente
    };
};