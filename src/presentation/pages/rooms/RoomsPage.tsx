import { useRooms } from '../../hooks/useRooms';
import { useReservationModal } from '../../hooks/useReservationModal';
import { ReservationModal } from '../../components/rooms/ReservationModal';

export const RoomsPage = () => {
    const { rooms, loading, error } = useRooms();
    const { selectedRoom, isModalOpen, handleOpenModal, handleCloseModal } = useReservationModal();

    return (
        <div className="min-h-screen bg-slate-900 text-slate-200 p-8">
            <div className="max-w-7xl mx-auto space-y-8">
                
                <div className="text-center space-y-4">
                    <h2 className="text-4xl font-extrabold text-white tracking-tight">
                        Nuestras <span className="text-amber-500">Habitaciones</span>
                    </h2>
                    <p className="text-slate-400 max-w-2xl mx-auto">
                        Explora nuestras opciones de alojamiento y encuentra el espacio perfecto para tu estadía.
                    </p>
                </div>

                {loading && (
                    <div className="text-center text-amber-500 font-bold mt-12 animate-pulse">
                        Cargando habitaciones disponibles...
                    </div>
                )}

                {error && (
                    <div className="text-center text-red-500 font-bold mt-12 bg-red-500/10 p-4 rounded-lg border border-red-500/20">
                        {error}
                    </div>
                )}

                {!loading && !error && (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
                        {rooms.map(room => (
                            <div key={room.id} className="bg-slate-800 rounded-2xl overflow-hidden border border-slate-700 hover:border-amber-500/50 transition-colors group">
                                <div className="relative h-64 overflow-hidden bg-slate-700 flex items-center justify-center">
                                    {room.imagenUrl ? (
                                        <img src={room.imagenUrl} alt={room.nombre} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                    ) : (
                                        <span className="text-slate-500 font-medium">Sin Imagen</span>
                                    )}
                                    <div className="absolute top-4 right-4 bg-slate-900/80 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-semibold border border-slate-700 text-amber-400">
                                        ${room.precio} / noche
                                    </div>
                                </div>
                                <div className="p-6 space-y-4">
                                    <div className="flex justify-between items-start">
                                        <h3 className="text-xl font-bold text-white">{room.nombre}</h3>
                                        <span className={`text-xs px-2 py-1 rounded-md font-bold ${room.estado === 'Disponible' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'}`}>
                                            {room.estado}
                                        </span>
                                    </div>
                                    <p className="text-sm text-slate-400 line-clamp-2">{room.descripcion}</p>
                                    
                                    <button 
                                        onClick={() => handleOpenModal(room)}
                                        disabled={room.estado !== 'Disponible'}
                                        className="w-full px-4 py-3 text-slate-900 bg-amber-500 rounded-lg font-bold hover:bg-amber-400 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        {room.estado === 'Disponible' ? 'Reservar Ahora' : 'No Disponible'}
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            <ReservationModal 
                isOpen={isModalOpen} 
                onClose={handleCloseModal} 
                room={selectedRoom} 
            />
        </div>
    );
};