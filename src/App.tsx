import { BrowserRouter } from "react-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AppRouter } from "./router/AppRouter";
import { PayPalScriptProvider } from "@paypal/react-paypal-js";

const queryClient = new QueryClient();

// Configuración inicial de PayPal
const paypalOptions = {
    "clientId": import.meta.env.VITE_PAYPAL_CLIENT_ID || "test", 
    currency: "USD",
    intent: "capture",
};

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <PayPalScriptProvider options={paypalOptions}>
        <BrowserRouter>
          <AppRouter />
        </BrowserRouter>
      </PayPalScriptProvider>
    </QueryClientProvider>
  );
}

export default App;