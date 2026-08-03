import { useState, useEffect } from 'react';
import { getRooms } from '../../core/api/hotel.api';
import type { Room } from '../../core/models/room.model';

export const useRooms = () => {
    const [rooms, setRooms] = useState<Room[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchRooms = async () => {
            try {
                setLoading(true);
                const data = await getRooms();
                setRooms(data);
                setError(null);
            } catch {
                setError('Error al cargar el catálogo de habitaciones.');
                setRooms([]);
            } finally {
                setLoading(false);
            }
        };

        fetchRooms();
    }, []);

    return {
        rooms,
        loading,
        error
    };
};