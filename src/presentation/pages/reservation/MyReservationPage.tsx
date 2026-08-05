import { useEffect, useState } from 'react';
import { getMyReservations } from '../../../core/api/reservation.api';
import { CalendarDays, Clock, CheckCircle } from 'lucide-react';
import { useAuthStore } from '../../stores/authStore'; 

interface ReservationData {
    id: string;
    fechaCheckIn: string;
    fechaCheckOut: string;
    montoTotal: number;
    estadoTransaccion: string;
}

export const MyReservationsPage = () => {
    const [reservations, setReservations] = useState<ReservationData[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const authStore = useAuthStore() as { token?: string };

useEffect(() => {
    const fetchReservations = async () => {
        try {
            const data = await getMyReservations();
            setReservations(data || []);
        } catch (err) {
            setError('No se pudieron cargar tus reservaciones.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    if (authStore.token) {
        fetchReservations();
    } else {
        setLoading(false);
        setError('Debes iniciar sesión para ver tus reservaciones.');
    }
}, [authStore.token]);

    return (
        <div className="max-w-7xl mx-auto space-y-8 animate-in fade-in duration-500">
            <div>
                <h1 className="text-3xl font-extrabold text-white">
                    Mis <span className="text-amber-500">Reservaciones</span>
                </h1>
                <p className="text-slate-400 mt-2">
                    Consulta el historial y estado de tus estancias en Luxe Hotel.
                </p>
            </div>

            {loading ? (
                <div className="text-center py-20 text-amber-500 animate-pulse font-medium">
                    Cargando reservaciones...
                </div>
            ) : error ? (
                <div className="p-4 bg-red-900/20 border border-red-500/50 rounded-lg text-red-400 text-center">
                    {error}
                </div>
            ) : reservations.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-20 px-4 border border-dashed border-slate-700 rounded-2xl bg-slate-900/50">
                    <CalendarDays className="w-16 h-16 text-slate-600 mb-4" />
                    <p className="text-slate-400 text-lg">Aún no tienes reservaciones registradas.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {reservations.map((res) => (
                        <div key={res.id} className="bg-slate-800 rounded-2xl border border-slate-700 p-6 shadow-lg">
                            <div className="flex justify-between items-start mb-4">
                                <h3 className="text-lg font-bold text-white">
                                    Reserva <span className="text-amber-500">#{res.id.split('-')[0]}</span>
                                </h3>
                                {res.estadoTransaccion === 'Completado' ? (
                                    <span className="flex items-center gap-1 text-xs px-2.5 py-1 bg-green-500/20 text-green-400 rounded-md font-semibold">
                                        <CheckCircle className="w-3.5 h-3.5" /> Pagado
                                    </span>
                                ) : (
                                    <span className="flex items-center gap-1 text-xs px-2.5 py-1 bg-amber-500/20 text-amber-400 rounded-md font-semibold">
                                        <Clock className="w-3.5 h-3.5" /> Pendiente
                                    </span>
                                )}
                            </div>
                            
                            <div className="space-y-2 text-sm text-slate-300 mb-6">
                                <p><span className="font-medium text-slate-400">Check-in:</span> {new Date(res.fechaCheckIn).toLocaleDateString()}</p>
                                <p><span className="font-medium text-slate-400">Check-out:</span> {new Date(res.fechaCheckOut).toLocaleDateString()}</p>
                                <p><span className="font-medium text-slate-400">Total:</span> <span className="text-white font-bold">${res.montoTotal}</span></p>
                            </div>
                            
                            {res.estadoTransaccion === 'Pendiente' && (
                                <button className="w-full py-2 bg-amber-500 hover:bg-amber-400 text-slate-900 font-bold rounded-lg transition-colors text-sm">
                                    Completar Pago
                                </button>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};