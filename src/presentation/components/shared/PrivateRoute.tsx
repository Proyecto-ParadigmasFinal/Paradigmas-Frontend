import { Navigate, Outlet } from 'react-router';
import { useAuthStore } from '../../stores/authStore';

export const PrivateRoute = () => {
    const { authenticated } = useAuthStore();

    return authenticated ? <Outlet /> : <Navigate to="/auth/login" replace />;
};