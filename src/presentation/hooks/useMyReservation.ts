import { useState, useEffect } from 'react';
import { getMyReservations } from '../../core/api/reservation.api';
import { useAuthStore } from '../stores/authStore';
import type { Reservation } from '../../core/models/reservation.model';

export const useMyReservations = () => {
    const [reservations, setReservations] = useState<Reservation[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    
    const { token, authenticated } = useAuthStore();

    useEffect(() => {
        const fetchReservations = async () => {
            if (!authenticated || !token) {
                setLoading(false);
                return;
            }

            try {
                setLoading(true);
                const data = await getMyReservations();
                setReservations(data);
                setError(null);
            } catch (err) {
                console.error("Falló la carga de reservaciones:", err);
                setError('Error al cargar el historial de reservaciones.');
                setReservations([]);
            } finally {
                setLoading(false);
            }
        };

        fetchReservations();
    }, [token, authenticated]);

    return {
        reservations,
        loading,
        error
    };
};