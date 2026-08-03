import { useState } from 'react';
import { createPayPalOrder, capturePayPalOrder } from '../../core/api/payment.api';
import type { ReservationPaymentData } from '../../core/models/payment.model';

export const usePayPal = () => {
    const [isProcessing, setIsProcessing] = useState(false);
    const [paymentError, setPaymentError] = useState<string | null>(null);

    const handleCreateOrder = async (datosReserva: ReservationPaymentData) => {
        try {
            const data = await createPayPalOrder(datosReserva);
            return data.id; 
        } catch (error) {
            console.error("Error creando orden:", error);
            setPaymentError('No se pudo iniciar el pago');
            throw error;
        }
    };

    const handleApproveOrder = async (orderId: string, onSuccess: () => void) => {
        setIsProcessing(true);
        try {
            const result = await capturePayPalOrder(orderId);
            if (result.status === "COMPLETED") {
                onSuccess(); 
            }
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