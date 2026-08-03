export interface Room {
    id: string;
    nombre: string;
    descripcion: string;
    precio: number;
    estado: string;
    imagenUrl?: string;
    tipo?: string;
    capacidadPersonas?: number;
    numeroHabitacion?: string;
}

export interface RoomCreateRequest {
    nombre: string;
    descripcion: string;
    precio: number;
    estado: string;
    imagenUrl?: string;
    tipo: string;
    capacidadPersonas?: number;
    numeroHabitacion?: string;
}

export interface RoomUpdateRequest extends RoomCreateRequest {
    id: string;
}