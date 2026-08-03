import { Link, useNavigate, Outlet } from 'react-router';
import { useAuthStore } from '../../stores/authStore';
import { Hotel, LogOut, Home, BedDouble, CalendarDays, ShieldCheck } from 'lucide-react';

export const Navbar = () => {
    const { logout, role } = useAuthStore();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/auth/login');
    };

    const isAdmin = role === 'Administrador' || role === 'Admin' || role === 'SYS_ADMIN';

    return (
        <>
            <nav className="bg-slate-900 border-b border-slate-800 text-slate-200 shadow-md">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                        
                        {/* Icono */}
                        <div className="flex items-center space-x-3">
                            <span className="flex items-center justify-center text-xl font-extrabold text-amber-500 tracking-wider">
                                <Hotel className="mr-1" /> LUXE HOTEL
                            </span>
                        </div>

                        {/* Enlaces a las Otras Páginas */}
                        <div className="hidden md:flex items-center space-x-6">
                            <Link to="/" className="flex items-center gap-2 hover:text-amber-400 transition-colors font-medium">
                                <Home className="w-4 h-4" /> Inicio
                            </Link>
                            <Link to="/rooms" className="flex items-center gap-2 hover:text-amber-400 transition-colors font-medium">
                                <BedDouble className="w-4 h-4" /> Habitaciones
                            </Link>
                            <Link to="/reservations" className="flex items-center gap-2 hover:text-amber-400 transition-colors font-medium">
                                <CalendarDays className="w-4 h-4" /> Mis Reservas
                            </Link>

                            {/* Para los Administradores */}
                            {isAdmin && (
                                <div className="pl-4 border-l border-slate-700 flex items-center space-x-4">
                                    <span className="flex items-center gap-1 text-xs px-2.5 py-1 bg-amber-500/20 text-amber-400 rounded-md font-semibold">
                                        <ShieldCheck className="w-3.5 h-3.5" /> Admin Panel
                                    </span>
                                    <Link to="/admin/rooms" className="hover:text-amber-400 transition-colors text-sm font-medium">
                                        Gestionar Habitaciones
                                    </Link>
                                </div>
                            )}
                        </div>

                        {/* Botón de Logout */}
                        <div className="flex items-center space-x-4">
                            <button
                                onClick={handleLogout}
                                className="flex items-center justify-center px-4 py-2 text-sm font-semibold text-slate-900 bg-amber-500 rounded-lg hover:bg-amber-400 transition-all cursor-pointer"
                            >
                                Salir <LogOut className="ml-2 w-4 h-4" />
                            </button>
                        </div>

                    </div>
                </div>
            </nav>

            {/* Contenedor donde se renderizan las páginas hijas protegidas */}
            <main className="min-h-[calc(100vh-4rem)] bg-slate-900 text-slate-100 p-6">
                <Outlet />
            </main>
        </>
    );
};