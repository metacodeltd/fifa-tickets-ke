import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { payHeroService } from "@/lib/payhero-service";
import { Loader2 } from "lucide-react";
import mpesaLogo from "@/assets/mpesa.png"; // Make sure this path matches your assets folder

const PaymentProcessingPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { orderId, phone, amount, transactionId, ticketData } = location.state || {};
  const [status, setStatus] = useState("pending");

  useEffect(() => {
    let interval: NodeJS.Timeout;
    const checkStatus = async () => {
      const res = await payHeroService.checkPaymentStatus(transactionId);
      if (res.status === "SUCCESS") {
        setStatus("success");
        clearInterval(interval);
        navigate("/ticket", { state: { ticketData } });
      } else if (res.status === "FAILED") {
        setStatus("failed");
        clearInterval(interval);
        navigate("/payment-failed", { state: { orderId, amount, error: res.message } });
      }
    };
    interval = setInterval(checkStatus, 4000);
    return () => clearInterval(interval);
  }, [transactionId, navigate, orderId, amount, ticketData]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white">
      <img src={mpesaLogo} alt="Mpesa" className="h-16 mb-4" />
      <div className="bg-green-700 text-white px-8 py-4 rounded-t-lg w-full max-w-md text-center font-bold text-xl">
        Processing Payment
      </div>
      <div className="bg-white border border-green-700 px-8 py-6 rounded-b-lg w-full max-w-md text-center">
        <div className="mb-4 text-blue-700">
          Your order is being processed. Please check your M-Pesa phone number <b>{phone}</b> for the STK push prompt.
        </div>
        <Loader2 className="mx-auto animate-spin h-8 w-8 text-green-700" />
        <div className="mt-4 text-gray-600 text-sm">
          You can wait here while we confirm your payment.<br />
          This page is automatically checking the payment status every few seconds.
        </div>
      </div>
    </div>
  );
};

export default PaymentProcessingPage;