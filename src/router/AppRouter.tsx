import { Navigate, Route, Routes } from "react-router";
import { LoginPage } from "../presentation/pages/auth/LoginPage";
import { RegisterPage } from "../presentation/pages/auth/RegisterPage";
import { useAuthStore } from "../presentation/stores/authStore";
import { PrivateRoute } from "../presentation/components/shared/PrivateRoute";
import { Navbar } from "../presentation/components/layout/Navbar";
import { HomePage } from "../presentation/pages/home/HomePage";
import { RoomsPage } from "../presentation/pages/rooms/RoomsPage";
import { MyReservationsPage } from "../presentation/pages/reservation/MyReservationPage";
import { ManageRoomsPage } from "../presentation/pages/admin/ManageRoomsPage";
import { AdminReservationsPage } from "../presentation/components/admin/AdminReservationPage";

export const AppRouter = () => {
  const { authenticated } = useAuthStore();

  return (
    <div className="min-h-screen bg-slate-900 font-sans">
      <Routes>
        
        {/* Layout con Navbar para TODOS (Invitados y Usuarios) */}
        <Route element={<Navbar />}>
          
          {/* --- RUTAS PÚBLICAS (Previsualización de Invitado) --- */}
          <Route path="/" element={<HomePage />} />
          <Route path="/rooms" element={<RoomsPage />} />

          {/* --- RUTAS PRIVADAS (Requieren sesión) --- */}
          <Route element={<PrivateRoute />}>
            <Route path="/reservations" element={<MyReservationsPage />} />
            
            {/* Rutas Privadas Exclusivas para el Administrador */}
            <Route element={<PrivateRoute allowedRoles={['Admin', 'Administrador']} />}>
              <Route path="/admin/rooms" element={<ManageRoomsPage />} />
              <Route path="/admin/reservations" element={<AdminReservationsPage />} />
            </Route>
          </Route>

        </Route>

        {/* --- RUTAS DE AUTENTICACIÓN (Sin Navbar) --- */}
        <Route path="/auth">
          <Route
            path="login"
            element={
              authenticated ? <Navigate to="/" replace /> : <LoginPage />
            }
          />
          <Route
            path="register"
            element={
              authenticated ? <Navigate to="/" replace /> : <RegisterPage />
            }
          />
        </Route>

      </Routes>
    </div>
  );
};