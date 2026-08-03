import { Link } from 'react-router';
import { BedDouble, CalendarDays } from 'lucide-react';
import { AmenitiesSection } from '../../components/home/AmenitiesSection';

export const HomePage = () => {
    return (
        <div className="space-y-16 pb-12 animate-in fade-in duration-500">
            
            {/* Banner */}
            <div className="relative rounded-3xl overflow-hidden bg-slate-800 border border-slate-700 p-8 md:p-16 text-center md:text-left flex flex-col md:flex-row items-center justify-between">
                <div className="max-w-2xl space-y-6 z-10">

                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight">
                        Tu descanso ideal comienza <span className="text-amber-500">aquí</span>
                    </h1>
                    <p className="text-slate-300 text-base md:text-lg max-w-xl">
                        Descubre una experiencia inigualable en Luxe Hotel. Habitaciones diseñadas para tu máximo confort, servicios exclusivos y la mejor atención para tus próximas vacaciones o viaje de negocios.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center gap-4 pt-4">
                        <Link 
                            to="/rooms" 
                            className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 bg-amber-500 text-slate-900 font-bold rounded-xl hover:bg-amber-400 transition-all gap-2"
                        >
                            <BedDouble className="w-5 h-5" /> Explorar Habitaciones
                        </Link>
                        <Link 
                            to="/reservations" 
                            className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 bg-slate-700/50 text-white font-semibold rounded-xl hover:bg-slate-700 transition-all border border-slate-600 gap-2"
                        >
                            <CalendarDays className="w-5 h-5" /> Mis Reservaciones
                        </Link>
                    </div>
                </div>

                {/* Imagen del HOtel */}
                <div className="hidden lg:flex mt-8 md:mt-0 w-full md:w-1/2 justify-center z-10">
                    <img src="/src/assets/hotelimg.avif" className='relative w-80 h-80 rounded-full object-cover' />                    
                </div>
            </div>

            {/* Componente de las Tarjetas */}
            <AmenitiesSection />

        </div>
    );
};