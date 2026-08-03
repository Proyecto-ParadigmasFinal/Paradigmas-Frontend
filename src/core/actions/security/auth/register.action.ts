import { AxiosError } from "axios";
import { authHotelApi } from "../../../api/auth.hotel.api";
import type { ApiResponse } from "../../../../infrastructure/interfaces/api.response";
import type { ApiErrorResponse } from "../../../../infrastructure/interfaces/api-error.response";
import type { RegisterModel } from "../../../models/auth.model";

export const registerAction = async (registerData: RegisterModel): Promise<ApiResponse<unknown>> => {
    try {
        const { data } = await authHotelApi.post<ApiResponse<unknown>>(
            '/users/register', 
            registerData
        );

        return data;

    } catch (error) {
        const apiError = error as AxiosError<ApiErrorResponse>;

        if (apiError.response) {
            return {
                status: false,
                message: apiError.response.data.message || "Error al crear la cuenta"
            };
        } else {
            return {
                status: false,
                message: "Error de Conexión con el servidor"
            };
        }
    }
};