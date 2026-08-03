import axios from "axios";
import type { RoomCreateRequest, RoomUpdateRequest } from '../models/room.model';

export const hotelApi = axios.create({
    baseURL: import.meta.env.VITE_API_URL
});

hotelApi.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');

    if (token) {
        config.headers = config.headers || {};
        config.headers['Authorization'] = `Bearer ${token}`;
    }

    return config;
});

export const getRooms = async () => {
    try {
        const response = await hotelApi.get('/catalog');
        if (Array.isArray(response.data)) {
            return response.data;
        }
        if (Array.isArray(response.data.data)) {
            return response.data.data;
        }
        if (response.data.data && Array.isArray(response.data.data.items)) {
            return response.data.data.items;
        }
        if (Array.isArray(response.data.items)) {
            return response.data.items;
        }
        return [];
        
    } catch (error) {
        console.error("Error obteniendo las habitaciones:", error);
        throw error;
    }
};

export const createRoom = async (data: RoomCreateRequest) => {
    const response = await hotelApi.post('/catalog', data);
    return response.data;
};

export const updateRoom = async (id: string, data: RoomUpdateRequest) => {
    const response = await hotelApi.put(`/catalog/${id}`, data);
    return response.data;
};

export const deleteRoom = async (id: string) => {
    const response = await hotelApi.delete(`/catalog/${id}`);
    return response.data;
};