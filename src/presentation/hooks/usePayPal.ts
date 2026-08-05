import { useState } from 'react';
import { createPayPalOrder, capturePayPalOrder } from '../../core/api/payment.api';
import type { ReservationPaymentData } from '../../core/models/payment.model';

export const usePayPal = () => {
    const [isProcessing, setIsProcessing] = useState(false);
    const [paymentError, setPaymentError] = useState<string | null>(null);

    const handleCreateOrder = async (datosReserva: ReservationPaymentData) => {
        try {
            const data = await createPayPalOrder(datosReserva);
            return data.orderId; 
        } catch (error) {
            console.error("Error creando orden:", error);
            setPaymentError('No se pudo iniciar el pago');
            throw error;
        }
    };

const handleApproveOrder = async (orderId: string, onSuccess: () => void) => {
    setIsProcessing(true);
    try {
        await capturePayPalOrder(orderId);
        // Si no hubo error en C#, damos por hecho el éxito y cerramos la ventana
        onSuccess(); 
    } catch (error) {
        console.error("Error capturando orden:", error);
        setPaymentError('El pago fue procesado pero hubo un error al confirmar la reserva.');
    } finally {
        setIsProcessing(false);
    }
};

    return {
        handleCreateOrder,
        handleApproveOrder,
        isProcessing,
        paymentError
    };
};