import ETicket from "@/components/ETicket";
import { useLocation } from "react-router-dom";

const TicketPage = () => {
  const location = useLocation();
  const { ticketData } = location.state || {};

  if (!ticketData) {
    return <div className="text-center mt-12">No ticket data found.</div>;
  }

  return (
    <ETicket
      isOpen={true}
      onClose={() => {}}
      ticketData={ticketData}
    />
  );
};

export default TicketPage;