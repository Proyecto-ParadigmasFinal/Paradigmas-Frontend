import axios from "axios";

export const authHotelApi = axios.create({
    baseURL: import.meta.env.VITE_API_URL
});