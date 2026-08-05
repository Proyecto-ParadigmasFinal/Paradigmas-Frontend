import React, { useState, useMemo } from "react";
import { useReservationForm } from "../../hooks/useReservationForm";
import { PayPalCheckout } from "../../components/reservations/PayPalCheckout";
import type { Room } from "../../../core/models/room.model";
import type { ReservationPaymentData } from "../../../core/models/payment.model";

interface ReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
  room: Room | null;
}

const getLocalToday = () => {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

export const ReservationModal = ({
  isOpen,
  onClose,
  room,
}: ReservationModalProps) => {
  const {
    fechaCheckIn,
    setFechaCheckIn,
    fechaCheckOut,
    setFechaCheckOut,
    loading,
    error,
    generarReservaPendiente,
  } = useReservationForm(room);

  // 1. TODOS LOS HOOKS HASTA ARRIBA (Regla de React)
  const [showPayment, setShowPayment] = useState(false);
  const [reservaId, setReservaId] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);

  const { noches, precioTotal } = useMemo(() => {
    if (!fechaCheckIn || !fechaCheckOut || !room)
      return { noches: 0, precioTotal: 0 };

    const checkIn = new Date(fechaCheckIn);
    const checkOut = new Date(fechaCheckOut);

    const diffTime = checkOut.getTime() - checkIn.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    const nochesValidas = diffDays > 0 ? diffDays : 0;

    return {
      noches: nochesValidas,
      precioTotal: nochesValidas * room.precio,
    };
  }, [fechaCheckIn, fechaCheckOut, room]);

  const handleProcederPago = async (e: React.FormEvent) => {
    e.preventDefault();
    const response = await generarReservaPendiente();

    if (response) {
      setReservaId(response.reservationId);
      setShowPayment(true);
    }
  };

  const handlePaymentSuccess = () => {
    setIsSuccess(true);
  };

  // 2. SOLO HAY UN handleClose AHORA
  const handleClose = () => {
    setShowPayment(false);
    setIsSuccess(false); 
    onClose();
  };

  if (!isOpen || !room) return null;

  const minCheckIn = getLocalToday();
  const minCheckOut = fechaCheckIn || minCheckIn;

  const paymentData: ReservationPaymentData | null = reservaId
    ? {
        habitacionId: room.id,
        precioTotal: precioTotal,
        fechaCheckIn: fechaCheckIn,
        fechaCheckOut: fechaCheckOut,
        reservationId: reservaId,
      }
    : null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div className="bg-slate-800 rounded-2xl border border-slate-700 shadow-2xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in duration-200">
        <div className="p-6 space-y-6">
          <div>
            <h3 id="modal-title" className="text-2xl font-bold text-white">
              Reservar Habitación
            </h3>
            <p className="text-amber-500 font-medium">
              {room.nombre} - ${room.precio}/noche
            </p>
          </div>

          {error && (
            <div className="p-3 text-sm text-red-200 bg-red-900/50 border-l-4 border-red-500 rounded-md">
              {error}
            </div>
          )}

          {isSuccess ? (
            <div className="space-y-6 text-center animate-in zoom-in duration-300 py-4">
              <div className="w-20 h-20 mx-auto bg-green-500/20 text-green-500 rounded-full flex items-center justify-center">
                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-white">¡Reserva Completada!</h3>
              <p className="text-slate-300">
                Muchas gracias por tu compra. Tu ID de reserva es:<br />
                <span className="font-mono text-amber-500 font-bold block mt-2 text-lg">{reservaId}</span>
              </p>
              <p className="text-sm text-slate-400">Disfruta tu estancia con nosotros.</p>
              <button
                onClick={handleClose}
                className="w-full px-4 py-3 mt-6 text-slate-900 bg-amber-500 rounded-lg font-bold hover:bg-amber-400 transition-colors"
              >
                Volver al Inicio
              </button>
            </div>
          ) : !showPayment ? (
            <form onSubmit={handleProcederPago} className="space-y-4">
              <div>
                <label
                  htmlFor="checkin"
                  className="block mb-2 text-sm font-medium text-slate-300"
                >
                  Fecha de Check-In
                </label>
                <input
                  type="date"
                  id="checkin"
                  required
                  min={minCheckIn}
                  value={fechaCheckIn}
                  onChange={(e) => setFechaCheckIn(e.target.value)}
                  style={{ colorScheme: "dark" }}
                  className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg focus:ring-amber-500 focus:border-amber-500 outline-none text-white"
                />
              </div>

              <div>
                <label
                  htmlFor="checkout"
                  className="block mb-2 text-sm font-medium text-slate-300"
                >
                  Fecha de Check-Out
                </label>
                <input
                  type="date"
                  id="checkout"
                  required
                  min={minCheckOut}
                  value={fechaCheckOut}
                  onChange={(e) => setFechaCheckOut(e.target.value)}
                  style={{ colorScheme: "dark" }}
                  className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg focus:ring-amber-500 focus:border-amber-500 outline-none text-white"
                />
              </div>

              {noches > 0 && (
                <div className="p-4 bg-slate-900 rounded-lg border border-slate-700 flex justify-between items-center">
                  <span className="text-slate-300">
                    Total por {noches} {noches === 1 ? "noche" : "noches"}:
                  </span>
                  <span className="text-xl font-bold text-amber-500">
                    ${precioTotal.toFixed(2)}
                  </span>
                </div>
              )}

              <div className="flex gap-4 pt-4">
                <button
                  type="button"
                  onClick={handleClose}
                  disabled={loading}
                  className="w-full px-4 py-3 text-white bg-slate-700 rounded-lg font-bold hover:bg-slate-600 transition-colors disabled:opacity-50"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={
                    loading || !fechaCheckIn || !fechaCheckOut || noches <= 0
                  }
                  className="w-full px-4 py-3 text-slate-900 bg-amber-500 rounded-lg font-bold hover:bg-amber-400 transition-colors disabled:opacity-50"
                >
                  {loading ? "Procesando..." : "Confirmar Reserva"}
                </button>
              </div>
            </form>
          ) : paymentData ? (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-300">
              <button onClick={() => setShowPayment(false)} className="...">
                ← Volver a fechas
              </button>
              <PayPalCheckout
                datosReserva={paymentData}
                onPaymentSuccess={handlePaymentSuccess} 
              />
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
};