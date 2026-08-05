import { Link, useNavigate, Outlet } from 'react-router'; 
import { useAuthStore } from '../../stores/authStore';
import { Hotel, LogOut, Home, BedDouble, CalendarDays, ShieldCheck, LogIn, UserPlus, ClipboardList, Bed } from 'lucide-react';

export const Navbar = () => {
    const { logout, role, authenticated } = useAuthStore();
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
                            {authenticated && !isAdmin &&(
                            <Link to="/rooms" className="flex items-center gap-2 hover:text-amber-400 transition-colors font-medium">
                                <BedDouble className="w-4 h-4" /> Habitaciones
                            </Link>
                            )}
                            {authenticated && !isAdmin && (
                                <Link to="/reservations" className="flex items-center gap-2 hover:text-amber-400 transition-colors font-medium">
                                    <CalendarDays className="w-4 h-4" /> Mis Reservas
                                </Link>
                            )}

                            {/* Para los Administradores */}
                            {authenticated && isAdmin && (
                                <div className="pl-4 border-l border-slate-700 flex items-center space-x-4">
                                    <span className="flex items-center gap-1 text-xs px-2.5 py-1 bg-amber-500/20 text-amber-400 rounded-md font-semibold">
                                        <ShieldCheck className="w-3.5 h-3.5" /> Admin Panel
                                    </span>
                                    <Link to="/admin/rooms" className="flex items-center gap-1 hover:text-amber-400 transition-colors text-sm font-medium">
                                        <Bed className="w-4 h-4" /> Habitaciones
                                    </Link>
                                    <Link to="/admin/reservations" className="flex items-center gap-1 hover:text-amber-400 transition-colors text-sm font-medium">
                                        <ClipboardList className="w-4 h-4" /> Reservas
                                    </Link>
                                </div>
                            )}
                        </div>

                        {/* Botones de Autenticación / Logout */}
                        <div className="flex items-center space-x-4">
                            {authenticated ? (
                                <button
                                    onClick={handleLogout}
                                    className="flex items-center justify-center px-4 py-2 text-sm font-semibold text-slate-900 bg-amber-500 rounded-lg hover:bg-amber-400 transition-all cursor-pointer"
                                >
                                    Salir <LogOut className="ml-2 w-4 h-4" />
                                </button>
                            ) : (
                                <div className="flex items-center space-x-3">
                                    <Link 
                                        to="/auth/register"
                                        className="flex items-center justify-center px-4 py-2 text-sm font-semibold text-slate-300 hover:text-white transition-colors"
                                    >
                                        <UserPlus className="mr-2 w-4 h-4" /> Registrarse
                                    </Link>
                                    <Link 
                                        to="/auth/login"
                                        className="flex items-center justify-center px-4 py-2 text-sm font-semibold text-slate-900 bg-amber-500 rounded-lg hover:bg-amber-400 transition-all shadow-lg shadow-amber-500/20"
                                    >
                                        <LogIn className="mr-2 w-4 h-4" /> Iniciar Sesión
                                    </Link>
                                </div>
                            )}
                        </div>

                    </div>
                </div>
            </nav>

            <main className="min-h-[calc(100vh-4rem)] bg-slate-900 text-slate-100 p-6">
                <Outlet />
            </main>
        </>
    );
};