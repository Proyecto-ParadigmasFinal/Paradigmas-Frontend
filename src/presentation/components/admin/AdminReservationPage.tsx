import { useEffect, useState } from 'react';
import { getAllAdminReservations } from '../../../core/api/reservation.api'; // Ajusta la ruta según tus carpetas
import { CheckCircle, Clock } from 'lucide-react';

interface ReservationData {
    id: string;
    userId: string;
    fechaCheckIn: string;
    fechaCheckOut: string;
    montoTotal: number;
    estadoTransaccion: string;
    createdDate: string;
}

export const AdminReservationsPage = () => {
    const [reservations, setReservations] = useState<ReservationData[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchReservations = async () => {
            try {
                const data = await getAllAdminReservations();
                setReservations(data || []);
            } catch (err) {
                setError('Error al cargar la lista maestra de reservaciones.');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchReservations();
    }, []);

    return (
        <div className="max-w-7xl mx-auto space-y-8 animate-in fade-in duration-500">
            <div className="flex justify-between items-end">
                <div>
                    <h1 className="text-3xl font-extrabold text-white">
                        Gestión de <span className="text-amber-500">Reservas</span>
                    </h1>
                    <p className="text-slate-400 mt-2">
                        Panel de administrador para monitorear todas las transacciones del hotel.
                    </p>
                </div>
            </div>

            {loading ? (
                <div className="text-center py-20 text-amber-500 animate-pulse font-medium">
                    Cargando registros del sistema...
                </div>
            ) : error ? (
                <div className="p-4 bg-red-900/20 border border-red-500/50 rounded-lg text-red-400 text-center">
                    {error}
                </div>
            ) : (
                <div className="bg-slate-800 rounded-2xl border border-slate-700 overflow-hidden shadow-xl">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-slate-900/50 border-b border-slate-700 text-slate-400 text-xs uppercase tracking-wider">
                                    <th className="p-4 font-semibold">ID Reserva</th>
                                    <th className="p-4 font-semibold">Check-In / Out</th>
                                    <th className="p-4 font-semibold">Total</th>
                                    <th className="p-4 font-semibold">Estado</th>
                                    <th className="p-4 font-semibold text-right">Fecha Creación</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-700/50">
                                {reservations.map((res) => (
                                    <tr key={res.id} className="hover:bg-slate-700/20 transition-colors">
                                        <td className="p-4 text-slate-300 font-mono text-sm">
                                            {res.id.split('-')[0]}...
                                        </td>
                                        <td className="p-4 text-slate-300 text-sm">
                                            {new Date(res.fechaCheckIn).toLocaleDateString()} - {new Date(res.fechaCheckOut).toLocaleDateString()}
                                        </td>
                                        <td className="p-4 text-amber-500 font-bold">
                                            ${res.montoTotal}
                                        </td>
                                        <td className="p-4">
                                            {res.estadoTransaccion === 'Completado' ? (
                                                <span className="inline-flex items-center gap-1 text-xs px-2.5 py-1 bg-green-500/20 text-green-400 rounded-md font-semibold">
                                                    <CheckCircle className="w-3.5 h-3.5" /> Pagado
                                                </span>
                                            ) : (
                                                <span className="inline-flex items-center gap-1 text-xs px-2.5 py-1 bg-amber-500/20 text-amber-400 rounded-md font-semibold">
                                                    <Clock className="w-3.5 h-3.5" /> Pendiente
                                                </span>
                                            )}
                                        </td>
                                        <td className="p-4 text-right text-slate-400 text-sm">
                                            {new Date(res.createdDate).toLocaleDateString()}
                                        </td>
                                    </tr>
                                ))}
                                {reservations.length === 0 && (
                                    <tr>
                                        <td colSpan={5} className="p-8 text-center text-slate-500">
                                            No hay reservas registradas en el sistema.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    );
};