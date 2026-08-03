import { useState, useCallback } from 'react';
import { getRooms, createRoom, updateRoom, deleteRoom } from '../../core/api/hotel.api';
import type { Room, RoomCreateRequest, RoomUpdateRequest } from '../../core/models/room.model';

export const useManageRooms = () => {
    const [rooms, setRooms] = useState<Room[]>([]);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | undefined>(undefined);

    const fetchRooms = useCallback(async () => {
        try {
            setLoading(true);
            const data = await getRooms();
            setRooms(data);
            setError(undefined);
        } catch (err) {
            console.error("Error al cargar habitaciones:", err);
            setError("No se pudo cargar el inventario.");
        } finally {
            setLoading(false);
        }
    }, []);

    const addRoom = async (roomData: RoomCreateRequest) => {
        try {
            await createRoom(roomData);
            await fetchRooms();
            return true;
        } catch (err) {
            console.error("Error creando habitación:", err);
            setError("No se pudo crear la habitación.");
            return false;
        }
    };

    const editRoom = async (id: string, roomData: RoomUpdateRequest) => {
        try {
            await updateRoom(id, roomData);
            await fetchRooms();
            return true;
        } catch (err) {
            console.error("Error actualizando habitación:", err);
            setError("No se pudo actualizar la habitación.");
            return false;
        }
    };

    const removeRoom = async (id: string) => {
        try {
            await deleteRoom(id);
            await fetchRooms();
            return true;
        } catch (err) {
            console.error("Error eliminando habitación:", err);
            setError("No se pudo eliminar la habitación.");
            return false;
        }
    };

    return {
        rooms,
        loading,
        error,
        fetchRooms,
        addRoom,
        editRoom,
        removeRoom
    };
};