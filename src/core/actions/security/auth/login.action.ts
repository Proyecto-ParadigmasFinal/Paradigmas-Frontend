import { AxiosError } from "axios";
import { authHotelApi } from "../../../api/auth.hotel.api";
import type { LoginModel } from "../../../models/auth.model";
import type { ApiResponse } from "../../../../infrastructure/interfaces/api.response";
import type { LoginResponse } from "../../../../infrastructure/interfaces/login.response";
import type { ApiErrorResponse } from "../../../../infrastructure/interfaces/api-error.response";

export const loginAction = async (login: LoginModel): Promise<ApiResponse<LoginResponse>> => {
    try {
        const { data } = await authHotelApi.post<ApiResponse<LoginResponse>>(
            '/users/login', 
            login
        );

        return data;

    } catch (error) {
        const apiError = error as AxiosError<ApiErrorResponse>;

        console.error(apiError);

        if (apiError.response) {
            return {
                status: false,
                message: apiError.response.data.message || "Error al Iniciar Sesión"
            };
        } else if (apiError.request) {
            return {
                status: false,
                message: "Error de Conexión con el servidor"
            };
        } else {
            return {
                status: false,
                message: "Error Desconocido"
            };
        }
    }
};