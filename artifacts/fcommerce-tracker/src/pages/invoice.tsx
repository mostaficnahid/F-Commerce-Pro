import { useRoute } from "wouter";
import { useOrderDetails } from "@/hooks/use-orders";
import { useAuth } from "@/hooks/use-auth";
import { Layout } from "@/components/layout";
import { Link } from "wouter";
import { ArrowLeft, Printer } from "lucide-react";

export default function Invoice() {
  const [, params] = useRoute("/orders/:id");
  const orderId = parseInt(params?.id || "0");
  const { data: order, isLoading, isError } = useOrderDetails(orderId);
  const { user } = useAuth();

  const handlePrint = () => {
    window.print();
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
          <Link href="/orders" className="mt-6 inline-block text-primary hover:underline">
            Back to Orders
          </Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* Actions / Header - Hidden on Print */}
      <div className="mb-6 flex items-center justify-between no-print">
        <Link href="/orders" className="flex items-center gap-2 text-muted-foreground hover:text-foreground font-medium transition-colors">
          <ArrowLeft className="h-4 w-4" /> Back to Orders
        </Link>
        <button 
          onClick={handlePrint}
          className="flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground hover:bg-primary/90 rounded-xl font-bold shadow-lg shadow-primary/20 transition-all active:scale-95"
        >
          <Printer className="h-4 w-4" /> Print PDF
        </button>
      </div>

      {/* Invoice Document */}
      <div className="bg-white text-black p-8 md:p-12 rounded-2xl shadow-sm border border-gray-200 max-w-4xl mx-auto print:shadow-none print:border-none print:p-0">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-gray-200 pb-8 mb-8 gap-6">
          <div>
            <h1 className="text-4xl font-display font-black text-gray-900 tracking-tight">{user?.shopName}</h1>
            <p className="text-gray-500 mt-1 font-medium">Invoice Receipt</p>
          </div>
          <div className="text-left md:text-right bg-gray-50 p-4 rounded-xl border border-gray-100">
            <div className="text-sm text-gray-500 uppercase tracking-widest font-bold mb-1">Invoice No.</div>
            <div className="text-2xl font-bold text-gray-900">{order.invoiceNo}</div>
            <div className="text-sm text-gray-500 mt-2">Date: {new Date(order.createdAt).toLocaleDateString()}</div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-10">
          <div>
            <h3 className="text-sm text-gray-500 uppercase tracking-widest font-bold mb-3">Billed To</h3>
            <div className="bg-gray-50/50 p-5 rounded-xl border border-gray-100 h-full">
              <p className="font-bold text-lg text-gray-900">{order.customerName}</p>
              <p className="text-gray-600 mt-1">{order.phone}</p>
              {order.address && (
                <p className="text-gray-600 mt-3 whitespace-pre-wrap">{order.address}</p>
              )}
            </div>
          </div>
          
          <div>
            <h3 className="text-sm text-gray-500 uppercase tracking-widest font-bold mb-3">Payment Details</h3>
            <div className="bg-gray-50/50 p-5 rounded-xl border border-gray-100 h-full space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Method:</span>
                <span className="font-semibold text-gray-900">{order.paymentMethod}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Status:</span>
                <span className={`font-bold ${order.paymentStatus === 'Paid' ? 'text-green-600' : 'text-orange-600'}`}>
                  {order.paymentStatus}
                </span>
              </div>
              {order.paymentRef && (
                <div className="flex justify-between">
                  <span className="text-gray-600">Reference:</span>
                  <span className="font-mono text-sm bg-gray-200 px-2 py-1 rounded text-gray-800">{order.paymentRef}</span>
                </div>
              )}
              <div className="flex justify-between pt-3 border-t border-gray-200 mt-3">
                <span className="text-gray-600">Source:</span>
                <span className="font-medium text-gray-900">{order.sourceChannel}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-10 rounded-xl overflow-hidden border border-gray-200">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 text-gray-600 text-sm uppercase tracking-wider">
                <th className="p-4 font-bold border-b border-gray-200">Description</th>
                <th className="p-4 font-bold border-b border-gray-200 text-center">Qty</th>
                <th className="p-4 font-bold border-b border-gray-200 text-right">Unit Price</th>
                <th className="p-4 font-bold border-b border-gray-200 text-right">Amount</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="p-5 border-b border-gray-100">
                  <div className="font-semibold text-gray-900 text-lg">{order.productName}</div>
                </td>
                <td className="p-5 border-b border-gray-100 text-center font-medium text-gray-700">
                  {order.quantity}
                </td>
                <td className="p-5 border-b border-gray-100 text-right font-medium text-gray-700">
                  {formatMoney(order.unitPrice)}
                </td>
                <td className="p-5 border-b border-gray-100 text-right font-bold text-gray-900">
                  {formatMoney(order.unitPrice * order.quantity)}
                </td>
              </tr>
              {/* Total Row */}
              <tr className="bg-gray-50">
                <td colSpan={3} className="p-5 text-right font-bold text-gray-600 uppercase tracking-widest text-sm">
                  Total BDT
                </td>
                <td className="p-5 text-right font-black text-2xl text-gray-900">
                  {formatMoney(order.total)}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {order.notes && (
          <div className="mb-8 p-5 bg-yellow-50 text-yellow-800 rounded-xl border border-yellow-200/50">
            <h4 className="font-bold text-sm uppercase tracking-widest mb-2">Notes</h4>
            <p className="whitespace-pre-wrap">{order.notes}</p>
          </div>
        )}

        <div className="text-center text-gray-500 text-sm mt-16 pt-8 border-t border-gray-200">
          <p>Thank you for shopping with {user?.shopName}!</p>
          <p className="mt-1">If you have any questions concerning this invoice, please contact us.</p>
        </div>
      </div>
    </Layout>
  );
}
