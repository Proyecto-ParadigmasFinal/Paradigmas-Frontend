import { PayPalButtons } from "@paypal/react-paypal-js";
import { usePayPal } from '../../hooks/usePayPal';
import type { ReservationPaymentData } from '../../../core/models/payment.model';

interface Props {
    datosReserva: ReservationPaymentData;
    onPaymentSuccess: () => void;
}

export const PayPalCheckout = ({ datosReserva, onPaymentSuccess }: Props) => {
    const { handleCreateOrder, handleApproveOrder, paymentError, isProcessing } = usePayPal();

    return (
        <div className="w-full max-w-md mx-auto space-y-4">
            {isProcessing && (
                <div className="text-amber-500 text-center font-bold animate-pulse">
                    Procesando pago, no cierres esta ventana...
                </div>
            )}
            
            {paymentError && (
                <div className="p-3 bg-red-500/10 text-red-500 rounded-lg text-sm font-semibold">
                    {paymentError}
                </div>
            )}

            <div className="relative z-0">
                <PayPalButtons 
                    style={{ layout: "vertical", color: "gold", shape: "rect" }}
                    createOrder={() => handleCreateOrder(datosReserva)}
                    onApprove={(data) => handleApproveOrder(data.orderID, onPaymentSuccess)}
                    disabled={isProcessing}
                />
            </div>
        </div>
    );
};