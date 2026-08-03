import { useState } from 'react';
import type { Room } from '../../core/models/room.model';

export const useReservationModal = () => {
    const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
    const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

    const handleOpenModal = (room: Room) => {
        setSelectedRoom(room);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setSelectedRoom(null);
        setIsModalOpen(false);
    };

    return {
        selectedRoom,
        isModalOpen,
        handleOpenModal,
        handleCloseModal
    };
};