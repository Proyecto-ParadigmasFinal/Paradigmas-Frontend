import { Navigate, Route, Routes } from "react-router";
import { LoginPage } from "../presentation/pages/auth/LoginPage";
import { RegisterPage } from "../presentation/pages/auth/RegisterPage";
import { useAuthStore } from "../presentation/stores/authStore";
import { PrivateRoute } from "../presentation/components/shared/PrivateRoute";
import { Navbar } from "../presentation/components/layout/Navbar";
import { HomePage } from "../presentation/pages/home/HomePage";

export const AppRouter = () => {
  const { authenticated } = useAuthStore();

  return (
    <div className="min-h-screen bg-slate-900 font-sans">
      <Routes>
        {/* Rutas Protegidas */}
        <Route element={<PrivateRoute />}>
          
          <Route element={<Navbar />}>
            <Route path="/" element={<HomePage />} />
            
          </Route>
          
        </Route>

        {/* Rutas Públicas */}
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