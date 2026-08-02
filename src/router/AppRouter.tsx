import { Navigate, Route, Routes } from "react-router";
import { LoginPage } from "../presentation/pages/auth/LoginPage";
import { useAuthStore } from "../presentation/stores/authStore";
import { PrivateRoute } from "../presentation/components/shared/PrivateRoute";
import { RegisterPage } from "../presentation/pages/auth/RegisterPage";

const DashboardTemporal = () => (
  <div className="flex items-center justify-center min-h-screen bg-gray-50">
    <h1 className="text-4xl font-bold text-blue-600">
      Bienvenido al Sistema del Hotel
    </h1>
  </div>
);

export const AppRouter = () => {
  const { authenticated } = useAuthStore();

  return (
    <div className="min-h-screen bg-gray-100 font-sans">
      <Routes>
        <Route element={<PrivateRoute />}>
          <Route path="/" element={<DashboardTemporal />} />

        </Route>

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
