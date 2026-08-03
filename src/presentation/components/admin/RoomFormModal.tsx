import { useRoomForm } from '../../hooks/useRoomForm';
import type { Room, RoomCreateRequest, RoomUpdateRequest } from '../../../core/models/room.model';

interface Props {
    isOpen: boolean;
    onClose: () => void;
    roomToEdit?: Room;
    addRoom: (data: RoomCreateRequest) => Promise<boolean>;
    editRoom: (id: string, data: RoomUpdateRequest) => Promise<boolean>;
}

export const RoomFormModal = ({ isOpen, onClose, roomToEdit, addRoom, editRoom }: Props) => {
    const {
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
    } = useRoomForm(roomToEdit, onClose, addRoom, editRoom);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4">
            <div className="bg-slate-800 rounded-2xl border border-slate-700 shadow-2xl w-full max-w-lg overflow-y-auto max-h-[90vh] animate-in fade-in zoom-in duration-200">
                <div className="p-6 space-y-6">
                    <div>
                        <h3 className="text-2xl font-bold text-white">
                            {roomToEdit ? 'Editar Catálogo' : 'Añadir al Catálogo'}
                        </h3>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="col-span-2">
                                <label className="block mb-2 text-sm font-medium text-slate-300">Nombre</label>
                                <input 
                                    type="text" required value={nombre} onChange={(e) => setNombre(e.target.value)}
                                    className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg focus:ring-amber-500 focus:border-amber-500 outline-none text-white"
                                    placeholder="Ej. Suite Presidencial"
                                />
                            </div>

                            <div className="col-span-2">
                                <label className="block mb-2 text-sm font-medium text-slate-300">Descripción</label>
                                <textarea 
                                    required rows={2} value={descripcion} onChange={(e) => setDescripcion(e.target.value)}
                                    className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg focus:ring-amber-500 focus:border-amber-500 outline-none text-white resize-none"
                                />
                            </div>

                            <div>
                                <label className="block mb-2 text-sm font-medium text-slate-300">Tipo</label>
                                <select 
                                    value={tipo} onChange={(e) => setTipo(e.target.value)}
                                    className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg focus:ring-amber-500 focus:border-amber-500 outline-none text-white"
                                >
                                    <option value="Habitación">Habitación</option>
                                    <option value="Paquete">Paquete</option>
                                    <option value="Servicio">Servicio</option>
                                </select>
                            </div>

                            <div>
                                <label className="block mb-2 text-sm font-medium text-slate-300">Estado</label>
                                <select 
                                    value={estado} onChange={(e) => setEstado(e.target.value)}
                                    className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg focus:ring-amber-500 focus:border-amber-500 outline-none text-white"
                                >
                                    <option value="Disponible">Disponible</option>
                                    <option value="Ocupada">Ocupada</option>
                                    <option value="Mantenimiento">Mantenimiento</option>
                                </select>
                            </div>

                            <div>
                                <label className="block mb-2 text-sm font-medium text-slate-300">Precio (USD)</label>
                                <input 
                                    type="number" required min="0" step="0.01" value={precio} onChange={(e) => setPrecio(e.target.value)}
                                    className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg focus:ring-amber-500 outline-none text-white"
                                />
                            </div>

                            <div>
                                <label className="block mb-2 text-sm font-medium text-slate-300">Capacidad (Personas)</label>
                                <input 
                                    type="number" min="1" value={capacidadPersonas} onChange={(e) => setCapacidadPersonas(e.target.value)}
                                    className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg focus:ring-amber-500 outline-none text-white"
                                    placeholder="Ej. 2"
                                />
                            </div>

                            <div>
                                <label className="block mb-2 text-sm font-medium text-slate-300">Núm. Habitación</label>
                                <input 
                                    type="text" value={numeroHabitacion} onChange={(e) => setNumeroHabitacion(e.target.value)}
                                    className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg focus:ring-amber-500 outline-none text-white"
                                    placeholder="Ej. 101-A"
                                />
                            </div>

                            <div className="col-span-2">
                                <label className="block mb-2 text-sm font-medium text-slate-300">URL de Imagen (Opcional)</label>
                                <input 
                                    type="url" value={imagenUrl} onChange={(e) => setImagenUrl(e.target.value)}
                                    className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg focus:ring-amber-500 outline-none text-white"
                                    placeholder="https://ejemplo.com/imagen.jpg"
                                />
                            </div>
                        </div>

                        <div className="flex gap-4 pt-4 border-t border-slate-700 mt-4">
                            <button 
                                type="button" onClick={onClose} disabled={isSubmitting}
                                className="w-full px-4 py-3 text-white bg-slate-700 rounded-lg font-bold hover:bg-slate-600 transition-colors disabled:opacity-50"
                            >
                                Cancelar
                            </button>
                            <button 
                                type="submit" disabled={isSubmitting}
                                className="w-full px-4 py-3 text-slate-900 bg-amber-500 rounded-lg font-bold hover:bg-amber-400 transition-colors disabled:opacity-50"
                            >
                                {isSubmitting ? 'Guardando...' : 'Guardar'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};