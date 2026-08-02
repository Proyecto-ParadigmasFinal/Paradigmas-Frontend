import { create } from "zustand";
import { loginAction } from "../../core/actions/security/auth/login.action";
import type { LoginModel } from "../../core/models/auth.model";

export interface jwtPayload {
    "https://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress": string;
    jti: string;
    userId: string;
    "http://schemas.microsoft.com/ws/2008/06/identity/claims/role": string | string[];
    exp: number;
    iss: string;
    aud: string;
}

export interface LoginResponseData {
    token?: string;
    rol?: string;
    message?: string;
}

interface AuthStore {
    token?: string;
    email?: string;
    role?: string;
    authenticated: boolean;
    errorMessage?: string;
    login: (login: LoginModel) => Promise<void>;
    logout: () => void;
}

const storedToken = localStorage.getItem('token') || undefined;
const storedEmail = localStorage.getItem('email') || undefined;
const storedRole = localStorage.getItem('role') || undefined;

export const useAuthStore = create<AuthStore>()((set) => ({
    token: storedToken,
    email: storedEmail,
    role: storedRole,
    errorMessage: undefined,
    authenticated: isTokenValue(storedToken),

    login: async (loginData: LoginModel) => {
        set({ errorMessage: undefined }); 

        try {
            const response = (await loginAction(loginData)) as unknown as LoginResponseData;

            if (response && response.token) {
                const token = response.token;
                
                const payload = getPayload(token);
                const extractedRole = response.rol || getRoleFromPayload(payload) || "Cliente";
                const extractedEmail = loginData.correo; 

                localStorage.setItem("token", token);
                localStorage.setItem("role", extractedRole);
                localStorage.setItem("email", extractedEmail);

                set({
                    token: token,
                    email: extractedEmail,
                    role: extractedRole,
                    authenticated: true,
                    errorMessage: undefined
                });

                return;
            }

            set({ errorMessage: response?.message || "Falló el Inicio de Sesión", authenticated: false });
        } catch (error: unknown) {
            let errorMessage = "Error de conexión con el servidor";
            
            if (typeof error === 'object' && error !== null && 'response' in error) {
                const axiosError = error as { response?: { data?: { message?: string } } };
                if (axiosError.response?.data?.message) {
                    errorMessage = axiosError.response.data.message;
                }
            }

            set({ 
                errorMessage, 
                authenticated: false 
            });
        }
    },

    logout: () => {
        localStorage.removeItem("token");
        localStorage.removeItem("email");
        localStorage.removeItem("role");

        set({ 
            token: undefined, 
            email: undefined, 
            role: undefined, 
            authenticated: false,
            errorMessage: undefined
        });
    }
}));

function isTokenValue(token?: string): boolean {
    const payload = getPayload(token);
    if (!payload || !payload.exp) return false;
    
    const now = Math.floor(Date.now() / 1000);
    return payload.exp > now;
}

function getRoleFromPayload(payload: jwtPayload | undefined): string | undefined {
    if (!payload) return undefined;
    const claim = "http://schemas.microsoft.com/ws/2008/06/identity/claims/role";
    const roles = payload[claim];
    
    if (!roles) return undefined;
    if (Array.isArray(roles)) return roles[0];
    return roles;
}

function getPayload(token?: string): jwtPayload | undefined {
    if (!token) return undefined;
    try {
        return JSON.parse(atob(token.split('.')[1])) as jwtPayload;
    } catch {
        return undefined;
    }
}