import { useState } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Download, Mail } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import jsPDF from "jspdf";
import { QRCodeSVG } from "qrcode.react";
import tikitiLogo from "@/assets/tikiti-logo.png"; // Update with your logo path

interface ETicketProps {
  isOpen: boolean;
  onClose: () => void;
  ticketData: {
    ticketId: string;
    matchDate: string;
    matchTime: string;
    teamA: string;
    teamB: string;
    venue: string;
    ticketType: string;
    quantity: number;
    totalAmount: string;
    holderEmail: string;
    holderName: string;
    gate: string;
    section: string;
    row: string;
    gateOpenTime: string;
  };
}

function generateTicketCode() {
  const randomDigit = Math.floor(Math.random() * 9) + 1; // 1-9
  let fourDigits = "";
  for (let i = 0; i < 4; i++) {
    fourDigits += Math.floor(Math.random() * 10); // 0-9
  }
  return `#CAC${randomDigit}-${fourDigits}`;
}

const ETicket = ({ isOpen, onClose, ticketData }: ETicketProps) => {
  const [isSending, setIsSending] = useState(false);
  const { toast } = useToast();

  const ticketCode = generateTicketCode();

  const handleDownload = async () => {
    try {
      const pdf = new jsPDF({
        orientation: 'landscape',
        unit: 'mm',
        format: [140, 100]
      });

      // White background
      pdf.setFillColor(255, 255, 255);
      pdf.rect(0, 0, 140, 100, 'F');

      // Logo (centered, yellow background)
  pdf.roundedRect(55, 5, 30, 15, 3, 3, 'F'); // larger rounded rect
pdf.addImage(tikitiLogo, 'PNG', 60, 7, 30, 11); // bigger logo inside

      // Match Title
      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(13);
      pdf.setTextColor(33, 37, 41);
      pdf.text(`${ticketData.teamA.toUpperCase()} VS ${ticketData.teamB.toUpperCase()}`, 70, 25, { align: 'center' });

      // Ticket Type
      pdf.setFontSize(11);
      pdf.setTextColor(255, 193, 7);
      pdf.text(ticketData.ticketType, 70, 31, { align: 'center' });

      // Admission note (smaller, not bold, two lines)
      pdf.setFont('helvetica', 'normal');
      pdf.setFontSize(7);
      pdf.setTextColor(100);
      pdf.text("This ticket must be presented for admission.", 70, 36, { align: 'center', maxWidth: 120 });
      pdf.text("Ticket is not refundable unless in the case of event cancellation or postponement.", 70, 40, { align: 'center', maxWidth: 140 });

      // Yellow divider line
      pdf.setDrawColor(255, 193, 7);
      pdf.setLineWidth(1);
      pdf.line(15, 43, 125, 43);

      // Left column: Ticket details
      pdf.setFontSize(8);
      pdf.setTextColor(100);
      pdf.setFont('helvetica', 'bold');
      pdf.text("TICKET HOLDER", 18, 50);
      pdf.setFontSize(10);
      pdf.setTextColor(33, 37, 41);
      pdf.text(ticketData.holderName.toUpperCase(), 18, 55);

      pdf.setFontSize(8);
      pdf.setTextColor(100);
      pdf.setFont('helvetica', 'bold');
      pdf.text("EVENT DATE", 18, 61);
      pdf.setFontSize(10);
      pdf.setTextColor(33, 37, 41);
      pdf.text(ticketData.matchDate, 18, 66);

      pdf.setFontSize(8);
      pdf.setTextColor(100);
      pdf.setFont('helvetica', 'bold');
      pdf.text("EVENT ADDRESS", 18, 72);
      pdf.setFontSize(10);
      pdf.setTextColor(33, 37, 41);
      pdf.text("MOI INTERNATIONAL", 18, 77);
      pdf.text("SPORTS CENTRE", 18, 81);

      // QR Code (right column)
      const qrCanvas = document.createElement('canvas');
      const QRCode = await import('qrcode');
      await QRCode.toCanvas(qrCanvas, ticketCode, { width: 60, margin: 1 });
      const qrImage = qrCanvas.toDataURL('image/png');
      pdf.addImage(qrImage, 'PNG', 105, 50, 22, 22);

      // Ticket Code below QR
      pdf.setFontSize(10);
      pdf.setTextColor(100);
      pdf.setFont('courier', 'bold');
      pdf.text(ticketCode, 116, 75, { align: 'center' });

      pdf.save(`Ticket.pdf`);
      toast({
        title: "Ticket Downloaded",
        description: "Your e-ticket has been downloaded as PDF successfully.",
      });
    } catch (error) {
      toast({
        title: "Download Failed",
        description: "Failed to generate PDF. Please try again.",
        variant: "destructive"
      });
    }
  };

  const handleSendEmail = async () => {
    setIsSending(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsSending(false);
    toast({
      title: "Ticket Sent",
      description: `E-ticket has been sent to ${ticketData.holderEmail}`,
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-lg p-0 overflow-hidden">
        <div className="bg-white p-2 space-y-2 rounded shadow border border-gray-300">
          <div className="flex flex-col items-center">
            <img src={tikitiLogo} alt="Tikiti" className="h-14 mb-2 mt-5" />
            <h2 className="text-lg font-bold text-gray-900">{ticketData.teamA} VS {ticketData.teamB}</h2>
            <div className="text-yellow-600 font-semibold text-base">{ticketData.ticketType}</div>
            <div className="text-[9px] text-gray-700 mt-2 text-center px-2 leading-tight">
              This ticket must be presented for admission.<br />
              Ticket is not refundable unless in the case of event cancellation or postponement.
            </div>
            <div className="w-full flex justify-center mt-1 mb-2">
              <div className="h-0.5 w-full bg-yellow-400 rounded"></div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 mt-2">
            <div>
              <div className="text-xs text-gray-500 font-semibold">TICKET HOLDER</div>
              <div className="text-sm font-bold text-gray-900">{ticketData.holderName}</div>
              <div className="text-xs text-gray-500 font-semibold mt-2">EVENT DATE</div>
              <div className="text-sm font-bold text-gray-900">{ticketData.matchDate}</div>
              <div className="text-xs text-gray-500 font-semibold mt-2">EVENT ADDRESS</div>
              <div className="text-sm font-bold text-gray-900 leading-tight">
                MOI INTERNATIONAL<br />SPORTS CENTRE
              </div>
            </div>
            <div className="flex flex-col items-center justify-center">
              <QRCodeSVG
                value={ticketCode}
                size={100}
                level="H"
                includeMargin={true}
                className="mb-2"
              />
              <div className="text-base text-gray-500 font-mono">{ticketCode}</div>
            </div>
          </div>
        </div>
        <div className="p-4 bg-white">
          <div className="flex gap-3">
            <Button
              onClick={handleDownload}
              variant="outline"
              className="flex-1"
            >
              <Download className="w-4 h-4 mr-2" />
              Download
            </Button>
            <Button
              onClick={handleSendEmail}
              disabled={isSending}
              className="flex-1 bg-orange-500 hover:bg-orange-600"
            >
              <Mail className="w-4 h-4 mr-2" />
              {isSending ? "Sending..." : "Send to Email"}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ETicket;