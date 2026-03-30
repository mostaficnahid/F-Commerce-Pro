import { useRef, useState } from "react";
import { useRoute } from "wouter";
import { useOrderDetails } from "@/hooks/use-orders";
import { useAuth } from "@/hooks/use-auth";
import { Layout } from "@/components/layout";
import { Link } from "wouter";
import { ArrowLeft, Printer, Download, Package2, Loader2 } from "lucide-react";

export default function Invoice() {
  const [, params] = useRoute("/orders/:id");
  const orderId = parseInt(params?.id || "0");
  const { data: order, isLoading, isError } = useOrderDetails(orderId);
  const { user } = useAuth();
  const invoiceRef = useRef<HTMLDivElement>(null);
  const [isDownloading, setIsDownloading] = useState(false);

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = async () => {
    if (!invoiceRef.current || !order) return;
    setIsDownloading(true);
    try {
      const [domToImage, { jsPDF }] = await Promise.all([
        import("dom-to-image-more"),
        import("jspdf"),
      ]);

      const el = invoiceRef.current;
      const scale = 2;
      const dataUrl = await domToImage.default.toPng(el, {
        width: el.scrollWidth * scale,
        height: el.scrollHeight * scale,
        style: { transform: `scale(${scale})`, transformOrigin: "top left" },
      });

      const pdf = new jsPDF({ unit: "mm", format: "a4", orientation: "portrait" });
      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      const imgProps = pdf.getImageProperties(dataUrl);
      const imgHeight = (imgProps.height * pageWidth) / imgProps.width;

      let y = 0;
      let remaining = imgHeight;
      while (remaining > 0) {
        pdf.addImage(dataUrl, "PNG", 0, y, pageWidth, imgHeight);
        remaining -= pageHeight;
        y -= pageHeight;
        if (remaining > 0) pdf.addPage();
      }

      pdf.save(`Invoice-${order.invoiceNo}.pdf`);
    } finally {
      setIsDownloading(false);
    }
  };

  const formatMoney = (amount: number) => {
    return new Intl.NumberFormat('en-BD', { style: 'currency', currency: 'BDT' }).format(amount);
  };

  if (isLoading) {
    return (
      <Layout>
        <div className="flex h-64 items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent" />
        </div>
      </Layout>
    );
  }

  if (isError || !order) {
    return (
      <Layout>
        <div className="text-center py-20">
          <h2 className="text-2xl font-bold text-destructive">Order Not Found</h2>
          <p className="text-muted-foreground mt-2">The order you are looking for does not exist or has been deleted.</p>
          <Link href="/orders" className="mt-6 inline-block text-primary hover:underline font-semibold">
            Back to Orders
          </Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* Actions / Header - Hidden on Print */}
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 no-print">
        <Link href="/orders" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground font-semibold transition-colors bg-white border border-border px-4 py-2.5 rounded-xl shadow-sm w-fit">
          <ArrowLeft className="h-4 w-4" /> Back to Orders
        </Link>
        <div className="flex items-center gap-3">
          <button 
            onClick={handleDownload}
            disabled={isDownloading}
            className="flex items-center justify-center gap-2 px-5 py-2.5 bg-white border border-border text-foreground hover:bg-muted rounded-xl font-bold shadow-sm transition-all active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {isDownloading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Download className="h-4 w-4" />}
            {isDownloading ? "Generating…" : "Download PDF"}
          </button>
          <button 
            onClick={handlePrint}
            className="flex items-center justify-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground hover:bg-primary/90 rounded-xl font-bold shadow-lg shadow-primary/30 transition-all active:scale-95"
          >
            <Printer className="h-4 w-4" /> Print Invoice
          </button>
        </div>
      </div>

      {/* Invoice Document */}
      <div ref={invoiceRef} className="bg-white text-black p-8 md:p-12 rounded-2xl shadow-xl border border-gray-200 max-w-4xl mx-auto print:shadow-none print:border-none print:p-0 relative overflow-hidden">
        {/* Top Accent Line */}
        <div className="absolute top-0 left-0 right-0 h-2 bg-primary no-print"></div>

        <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-gray-200 pb-8 mb-8 gap-6 mt-4 md:mt-0">
          <div className="flex items-center gap-4">
            <div className="bg-primary/10 p-3 rounded-2xl text-primary print:border print:border-gray-200">
              <Package2 className="h-8 w-8" />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-display font-black text-gray-900 tracking-tight">{user?.shopName}</h1>
              <p className="text-gray-500 mt-1 font-semibold tracking-wide uppercase text-sm">Invoice Receipt</p>
            </div>
          </div>
          <div className="text-left md:text-right bg-gray-50 p-5 rounded-2xl border border-gray-100 min-w-[200px]">
            <div className="text-xs text-gray-500 uppercase tracking-widest font-bold mb-1">Invoice No.</div>
            <div className="text-2xl font-black text-gray-900 font-display">{order.invoiceNo}</div>
            <div className="text-sm font-semibold text-gray-500 mt-2">Date: {new Date(order.createdAt).toLocaleDateString()}</div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div>
            <h3 className="text-xs text-gray-500 uppercase tracking-widest font-bold mb-3 flex items-center gap-2">
              <span className="w-4 h-4 rounded-full bg-gray-200 inline-flex items-center justify-center text-[10px] text-gray-600">1</span>
              Billed To
            </h3>
            <div className="bg-gray-50/80 p-6 rounded-2xl border border-gray-100 h-full">
              <p className="font-bold text-xl text-gray-900">{order.customerName}</p>
              <p className="text-gray-600 mt-1.5 font-medium">{order.phone}</p>
              {order.address && (
                <p className="text-gray-600 mt-4 whitespace-pre-wrap leading-relaxed">{order.address}</p>
              )}
            </div>
          </div>
          
          <div>
            <h3 className="text-xs text-gray-500 uppercase tracking-widest font-bold mb-3 flex items-center gap-2">
              <span className="w-4 h-4 rounded-full bg-gray-200 inline-flex items-center justify-center text-[10px] text-gray-600">2</span>
              Payment Details
            </h3>
            <div className="bg-gray-50/80 p-6 rounded-2xl border border-gray-100 h-full space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-500 font-medium">Method</span>
                <span className="font-bold text-gray-900 bg-white px-3 py-1 rounded-lg border border-gray-200 shadow-sm">{order.paymentMethod}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-500 font-medium">Status</span>
                <span className={`font-bold px-3 py-1 rounded-lg border shadow-sm ${
                  order.paymentStatus === 'Paid' 
                    ? 'text-green-700 bg-green-50 border-green-200' 
                    : 'text-orange-700 bg-orange-50 border-orange-200'
                }`}>
                  {order.paymentStatus}
                </span>
              </div>
              {order.paymentRef && (
                <div className="flex justify-between items-center">
                  <span className="text-gray-500 font-medium">Reference</span>
                  <span className="font-mono text-sm bg-gray-200 px-3 py-1 rounded-lg text-gray-800 font-bold">{order.paymentRef}</span>
                </div>
              )}
              <div className="flex justify-between items-center pt-4 border-t border-gray-200 mt-2">
                <span className="text-gray-500 font-medium">Source</span>
                <span className="font-bold text-gray-700">{order.sourceChannel}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-10 rounded-2xl overflow-hidden border border-gray-200 shadow-sm">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-100 text-gray-600 text-xs uppercase tracking-widest border-b border-gray-200">
                <th className="p-5 font-bold">Description</th>
                <th className="p-5 font-bold text-center">Qty</th>
                <th className="p-5 font-bold text-right">Unit Price</th>
                <th className="p-5 font-bold text-right">Amount</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="p-6 border-b border-gray-100">
                  <div className="font-bold text-gray-900 text-lg">{order.productName}</div>
                </td>
                <td className="p-6 border-b border-gray-100 text-center font-bold text-gray-700 text-lg">
                  {order.quantity}
                </td>
                <td className="p-6 border-b border-gray-100 text-right font-medium text-gray-600">
                  {formatMoney(order.unitPrice)}
                </td>
                <td className="p-6 border-b border-gray-100 text-right font-bold text-gray-900 text-lg">
                  {formatMoney(order.unitPrice * order.quantity)}
                </td>
              </tr>
              {/* Total Row */}
              <tr className="bg-gray-50">
                <td colSpan={3} className="p-6 text-right font-bold text-gray-500 uppercase tracking-widest text-sm border-t-2 border-gray-200">
                  Total Amount (BDT)
                </td>
                <td className="p-6 text-right font-black text-3xl text-primary font-display border-t-2 border-gray-200">
                  {formatMoney(order.total)}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {order.notes && (
          <div className="mb-10 p-6 bg-yellow-50 text-yellow-800 rounded-2xl border border-yellow-200">
            <h4 className="font-bold text-xs uppercase tracking-widest mb-2 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-yellow-400"></span>
              Special Notes
            </h4>
            <p className="whitespace-pre-wrap font-medium">{order.notes}</p>
          </div>
        )}

        <div className="text-center text-gray-500 text-sm mt-16 pt-8 border-t border-gray-200">
          <p className="font-bold text-gray-800 text-lg mb-2 font-display">Thank you for shopping with {user?.shopName}!</p>
          <p className="font-medium">If you have any questions concerning this invoice, please contact us.</p>
        </div>
      </div>
    </Layout>
  );
}
