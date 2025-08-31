import { useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";

const PaymentFailedPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { orderId, amount, error } = location.state || {};

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white">
      <div className="bg-red-100 border border-red-300 px-8 py-4 rounded-t-lg w-full max-w-md text-center font-bold text-xl text-red-700">
        Payment Failed
      </div>
      <div className="bg-white border border-red-300 px-8 py-6 rounded-b-lg w-full max-w-md text-center">
        <div className="mb-4 text-red-700">
          Unfortunately, your payment could not be processed.<br />
          <b>Order ID:</b> #{orderId}<br />
          <b>Amount:</b> KES {amount}
        </div>
        <div className="bg-blue-100 text-blue-700 p-3 rounded mb-4">
          <b>Order Response:</b> {error || "Request Cancelled by user."}
        </div>
        <Button onClick={() => navigate("/events")}>Back to Events</Button>
      </div>
    </div>
  );
};

export default PaymentFailedPage;