import { useEffect, useState } from 'react';
import { useManageRooms } from '../../hooks/useManageRooms';
import { RoomFormModal } from '../../components/admin/RoomFormModal';
import type { Room } from '../../../core/models/room.model';

export const ManageRoomsPage = () => {
    const { rooms, loading, error, fetchRooms, addRoom, editRoom, removeRoom } = useManageRooms();
    const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
    const [roomToEdit, setRoomToEdit] = useState<Room | undefined>(undefined);

    useEffect(() => {
        fetchRooms();
    }, [fetchRooms]);

    const handleOpenCreate = () => {
        setRoomToEdit(undefined);
        setIsModalOpen(true);
    };

    const handleOpenEdit = (room: Room) => {
        setRoomToEdit(room);
        setIsModalOpen(true);
    };

    const handleDelete = async (id: string) => {
        if (window.confirm('¿Estás seguro de que deseas eliminar esta habitación?')) {
            await removeRoom(id);
        }
    };

    return (
        <div className="min-h-screen bg-slate-900 text-slate-200 p-8">
            <div className="max-w-7xl mx-auto space-y-8">
                
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-800 pb-6">
                    <div>
                        <h2 className="text-3xl font-extrabold text-white tracking-tight">
                            Gestión de <span className="text-amber-500">Habitaciones</span>
                        </h2>
                        <p className="text-slate-400 text-sm mt-1">Administra el inventario y estado del catálogo.</p>
                    </div>
                    <button 
                        onClick={handleOpenCreate}
                        className="px-5 py-2.5 bg-amber-500 text-slate-900 font-bold rounded-lg hover:bg-amber-400 transition-colors"
                    >
                        + Añadir Habitación
                    </button>
                </div>

                {error && (
                    <div className="p-4 bg-red-500/10 border border-red-500/20 text-red-500 rounded-lg font-semibold">
                        {error}
                    </div>
                )}

                <div className="bg-slate-800 rounded-2xl border border-slate-700 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-slate-900/50 text-slate-400 text-sm uppercase tracking-wider">
                                    <th className="p-4 font-medium">Habitación</th>
                                    <th className="p-4 font-medium">Precio</th>
                                    <th className="p-4 font-medium">Estado</th>
                                    <th className="p-4 font-medium text-right">Acciones</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-700">
                                {loading ? (
                                    <tr>
                                        <td colSpan={4} className="p-8 text-center text-amber-500 animate-pulse font-bold">
                                            Cargando inventario...
                                        </td>
                                    </tr>
                                ) : rooms.length === 0 ? (
                                    <tr>
                                        <td colSpan={4} className="p-8 text-center text-slate-500">
                                            No hay habitaciones registradas.
                                        </td>
                                    </tr>
                                ) : (
                                    rooms.map((room) => (
                                        <tr key={room.id} className="hover:bg-slate-700/30 transition-colors">
                                            <td className="p-4">
                                                <p className="font-bold text-white">{room.nombre}</p>
                                                <p className="text-xs text-slate-400 truncate max-w-xs">{room.descripcion}</p>
                                            </td>
                                            <td className="p-4 font-semibold text-amber-500">${room.precio}</td>
                                            <td className="p-4">
                                                <span className={`text-xs px-2 py-1 rounded-md font-bold ${
                                                    room.estado === 'Disponible' ? 'bg-emerald-500/20 text-emerald-400' : 
                                                    room.estado === 'Ocupada' ? 'bg-amber-500/20 text-amber-400' : 
                                                    'bg-red-500/20 text-red-400'
                                                }`}>
                                                    {room.estado}
                                                </span>
                                            </td>
                                            <td className="p-4 text-right space-x-3">
                                                <button 
                                                    onClick={() => handleOpenEdit(room)}
                                                    className="text-sm font-semibold text-blue-400 hover:text-blue-300 transition-colors"
                                                >
                                                    Editar
                                                </button>
                                                <button 
                                                    onClick={() => handleDelete(room.id)}
                                                    className="text-sm font-semibold text-red-400 hover:text-red-300 transition-colors"
                                                >
                                                    Eliminar
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            <RoomFormModal 
                isOpen={isModalOpen} 
                onClose={() => setIsModalOpen(false)} 
                roomToEdit={roomToEdit}
                addRoom={addRoom}
                editRoom={editRoom}
            />
        </div>
    );
};