import { useState, useEffect } from 'react';
import type { Room, RoomCreateRequest, RoomUpdateRequest } from '../../core/models/room.model';

export const useRoomForm = (
    roomToEdit: Room | undefined, 
    onClose: () => void,
    addRoom: (data: RoomCreateRequest) => Promise<boolean>,
    editRoom: (id: string, data: RoomUpdateRequest) => Promise<boolean>
) => {
    const [nombre, setNombre] = useState<string>('');
    const [descripcion, setDescripcion] = useState<string>('');
    const [precio, setPrecio] = useState<number | string>('');
    const [estado, setEstado] = useState<string>('Disponible');
    const [imagenUrl, setImagenUrl] = useState<string>('');
    
    // Nuevos estados
    const [tipo, setTipo] = useState<string>('Habitación');
    const [capacidadPersonas, setCapacidadPersonas] = useState<number | string>('');
    const [numeroHabitacion, setNumeroHabitacion] = useState<string>('');

    const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

    useEffect(() => {
        if (roomToEdit) {
            setNombre(roomToEdit.nombre);
            setDescripcion(roomToEdit.descripcion);
            setPrecio(roomToEdit.precio);
            setEstado(roomToEdit.estado);
            setImagenUrl(roomToEdit.imagenUrl || '');
            setTipo(roomToEdit.tipo || 'Habitación');
            setCapacidadPersonas(roomToEdit.capacidadPersonas || '');
            setNumeroHabitacion(roomToEdit.numeroHabitacion || '');
        } else {
            setNombre('');
            setDescripcion('');
            setPrecio('');
            setEstado('Disponible');
            setImagenUrl('');
            setTipo('Habitación');
            setCapacidadPersonas('');
            setNumeroHabitacion('');
        }
    }, [roomToEdit]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        const baseData: RoomCreateRequest = {
            nombre,
            descripcion,
            precio: Number(precio),
            estado,
            tipo, // Agregado al envío
            imagenUrl: imagenUrl.trim() === '' ? undefined : imagenUrl,
            capacidadPersonas: capacidadPersonas === '' ? undefined : Number(capacidadPersonas),
            numeroHabitacion: numeroHabitacion.trim() === '' ? undefined : numeroHabitacion
        };

        let success = false;

        if (roomToEdit) {
            const updateData: RoomUpdateRequest = {
                ...baseData,
                id: roomToEdit.id
            };
            success = await editRoom(roomToEdit.id, updateData);
        } else {
            success = await addRoom(baseData);
        }

        setIsSubmitting(false);
        
        if (success) {
            onClose();
        }
    };

    return {
        nombre, setNombre,
        descripcion, setDescripcion,
        precio, setPrecio,
        estado, setEstado,
        imagenUrl, setImagenUrl,
        tipo, setTipo,
        capacidadPersonas, setCapacidadPersonas,
        numeroHabitacion, setNumeroHabitacion,
        isSubmitting,
        handleSubmit
    };
};