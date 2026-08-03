import { Wifi, Coffee, Waves, ShieldCheck } from 'lucide-react';

export const AmenitiesSection = () => {
    return (
        <div className="space-y-10">
            <div className="text-center space-y-3">
                <h2 className="text-3xl font-bold text-white tracking-tight">Servicios de Primer Nivel</h2>
                <p className="text-slate-400 max-w-2xl mx-auto">
                    Diseñamos cada espacio pensando en tu bienestar. Disfruta de instalaciones modernas y comodidades exclusivas durante toda tu estadía.
                </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {/* Tarjeta 1 */}
                <div className="p-6 bg-slate-800/40 border border-slate-700/50 rounded-2xl space-y-4 hover:bg-slate-800 hover:border-slate-600 transition-all group">
                    <div className="w-14 h-14 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-500 group-hover:scale-110 transition-transform">
                        <Wifi className="w-7 h-7" />
                    </div>
                    <div>
                        <h3 className="text-lg font-bold text-white mb-2">Wi-Fi de Alta Velocidad</h3>
                        <p className="text-sm text-slate-400 leading-relaxed">Conexión gratuita, estable y ultra rápida en todas las habitaciones y áreas comunes del hotel.</p>
                    </div>
                </div>

                {/* Tarjeta 2 */}
                <div className="p-6 bg-slate-800/40 border border-slate-700/50 rounded-2xl space-y-4 hover:bg-slate-800 hover:border-slate-600 transition-all group">
                    <div className="w-14 h-14 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-500 group-hover:scale-110 transition-transform">
                        <Coffee className="w-7 h-7" />
                    </div>
                    <div>
                        <h3 className="text-lg font-bold text-white mb-2">Desayuno Buffet</h3>
                        <p className="text-sm text-slate-400 leading-relaxed">Comienza tu día con una amplia selección gastronómica preparada por chefs internacionales.</p>
                    </div>
                </div>

                {/* Tarjeta 3 */}
                <div className="p-6 bg-slate-800/40 border border-slate-700/50 rounded-2xl space-y-4 hover:bg-slate-800 hover:border-slate-600 transition-all group">
                    <div className="w-14 h-14 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-500 group-hover:scale-110 transition-transform">
                        <Waves className="w-7 h-7" />
                    </div>
                    <div>
                        <h3 className="text-lg font-bold text-white mb-2">Piscina & Spa</h3>
                        <p className="text-sm text-slate-400 leading-relaxed">Zonas de relajación total con piscinas climatizadas, jacuzzis y servicios de masajes.</p>
                    </div>
                </div>

                {/* Tarjeta 4 */}
                <div className="p-6 bg-slate-800/40 border border-slate-700/50 rounded-2xl space-y-4 hover:bg-slate-800 hover:border-slate-600 transition-all group">
                    <div className="w-14 h-14 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-500 group-hover:scale-110 transition-transform">
                        <ShieldCheck className="w-7 h-7" />
                    </div>
                    <div>
                        <h3 className="text-lg font-bold text-white mb-2">Seguridad 24/7</h3>
                        <p className="text-sm text-slate-400 leading-relaxed">Sistemas avanzados de vigilancia y personal capacitado para garantizar tu tranquilidad absoluta.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};