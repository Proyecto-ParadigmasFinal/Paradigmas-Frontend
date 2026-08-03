import { Navigate, Outlet } from 'react-router';
import { useAuthStore } from '../../stores/authStore';

interface Props {
    allowedRoles?: string[];
}

export const PrivateRoute = ({ allowedRoles }: Props) => {
    const { authenticated, role } = useAuthStore();

    // 1. Tu validación original: Si no hay sesión, al login.
    if (!authenticated) {
        return <Navigate to="/auth/login" replace />;
    }

    // 2. Nueva capa: Si la ruta exige un rol específico, validamos que el usuario lo tenga.
    if (allowedRoles && role && !allowedRoles.includes(role)) {
        return <Navigate to="/" replace />;
    }

    // 3. Aprobado.
    return <Outlet />;
};