import { useState } from "react";
import { useOrders, useOrderMutations } from "@/hooks/use-orders";
import { Layout } from "@/components/layout";
import { CreateOrderDialog } from "@/components/create-order-dialog";
import { Link } from "wouter";
import { 
  Search, Download, Trash2, CheckCircle, 
  MoreVertical, FileText, Smartphone, Facebook, Instagram, MessageSquare, Phone
} from "lucide-react";
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";

export default function Orders() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"Paid" | "Pending" | "">("");
  
  const { data, isLoading } = useOrders({ 
    search: search || undefined, 
    status: statusFilter || undefined 
  });
  
  const { deleteOrder, markPaid, exportCsv } = useOrderMutations();

  const formatMoney = (amount: number) => {
    return new Intl.NumberFormat('en-BD', { style: 'currency', currency: 'BDT' }).format(amount);
  };

  const getSourceIcon = (source: string) => {
    switch (source) {
      case 'Messenger': return <MessageSquare className="h-3 w-3 mr-1.5 text-blue-500" />;
      case 'Facebook Page': return <Facebook className="h-3 w-3 mr-1.5 text-blue-600" />;
      case 'WhatsApp': return <Smartphone className="h-3 w-3 mr-1.5 text-green-500" />;
      case 'Instagram': return <Instagram className="h-3 w-3 mr-1.5 text-pink-500" />;
      case 'Phone Call': return <Phone className="h-3 w-3 mr-1.5 text-gray-500" />;
      default: return null;
    }
  };

  return (
    <Layout>
      <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl lg:text-4xl font-display font-bold text-foreground tracking-tight">All Orders</h1>
          <p className="text-muted-foreground mt-2 text-lg">Manage and track your sales</p>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={exportCsv}
            className="flex items-center gap-2 px-4 py-2.5 bg-white border border-border text-foreground hover:bg-muted rounded-xl font-semibold transition-all shadow-sm active:scale-95"
          >
            <Download className="h-4 w-4" />
            Export CSV
          </button>
          <CreateOrderDialog />
        </div>
      </div>

      <div className="bg-card rounded-2xl border border-border shadow-md overflow-hidden flex flex-col">
        {/* Toolbar */}
        <div className="p-5 border-b border-border bg-muted/20 flex flex-col sm:flex-row gap-4 items-center justify-between">
          <div className="relative w-full sm:w-96">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input 
              type="text" 
              placeholder="Search invoice, customer, product..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-input focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all shadow-sm font-medium"
            />
          </div>
          <div className="flex gap-2 w-full sm:w-auto">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as any)}
              className="w-full sm:w-48 px-4 py-2.5 rounded-xl bg-white border border-input focus:ring-2 focus:ring-primary outline-none text-sm font-medium shadow-sm cursor-pointer"
            >
              <option value="">All Statuses</option>
              <option value="Pending">Pending</option>
              <option value="Paid">Paid</option>
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto flex-1">
          <table className="w-full text-left border-collapse min-w-[900px]">
            <thead>
              <tr className="bg-muted/40 text-muted-foreground text-xs uppercase tracking-widest border-b border-border">
                <th className="p-5 font-bold">Invoice</th>
                <th className="p-5 font-bold">Customer</th>
                <th className="p-5 font-bold">Product</th>
                <th className="p-5 font-bold">Payment</th>
                <th className="p-5 font-bold">Source</th>
                <th className="p-5 font-bold text-right">Total</th>
                <th className="p-5 font-bold text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {isLoading ? (
                <tr>
                  <td colSpan={7} className="p-12 text-center">
                    <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-primary border-t-transparent" />
                  </td>
                </tr>
              ) : data?.orders?.length === 0 ? (
                <tr>
                  <td colSpan={7} className="p-16 text-center text-muted-foreground">
                    <FileText className="h-16 w-16 mx-auto mb-4 text-muted-foreground/30" />
                    <p className="text-xl font-bold text-foreground">No orders found</p>
                    <p className="text-base mt-2">Try adjusting your filters or create a new order.</p>
                  </td>
                </tr>
              ) : (
                data?.orders?.map((order) => (
                  <tr key={order.id} className="hover:bg-muted/30 transition-colors group">
                    <td className="p-5">
                      <div className="flex flex-col">
                        <Link href={`/orders/${order.id}`} className="font-bold text-primary hover:underline text-[15px]">
                          {order.invoiceNo}
                        </Link>
                        <span className="text-xs font-medium text-muted-foreground mt-1">
                          {new Date(order.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                    </td>
                    <td className="p-5">
                      <div className="font-bold text-foreground">{order.customerName}</div>
                      <div className="text-xs font-medium text-muted-foreground mt-0.5">{order.phone}</div>
                    </td>
                    <td className="p-5">
                      <div className="font-semibold text-foreground">{order.productName}</div>
                      <div className="text-xs font-medium text-muted-foreground mt-0.5">Qty: {order.quantity} × {formatMoney(order.unitPrice)}</div>
                    </td>
                    <td className="p-5">
                      <div className="flex flex-col items-start gap-1.5">
                        <span className={`
                          inline-flex items-center px-3 py-1 rounded-full text-xs font-bold shadow-sm border
                          ${order.paymentStatus === 'Paid' ? 'bg-success/15 text-success border-success/20' : 'bg-amber-500/15 text-amber-700 border-amber-500/20'}
                        `}>
                          {order.paymentStatus}
                        </span>
                        <span className="text-xs font-medium text-muted-foreground">{order.paymentMethod}</span>
                      </div>
                    </td>
                    <td className="p-5 text-sm">
                      <span className="inline-flex items-center px-2.5 py-1 rounded-lg bg-muted border border-border text-foreground font-medium text-xs">
                        {getSourceIcon(order.sourceChannel)}
                        {order.sourceChannel}
                      </span>
                    </td>
                    <td className="p-5 font-bold text-foreground text-right text-base">
                      {formatMoney(order.total)}
                    </td>
                    <td className="p-5 text-center">
                      <DropdownMenu>
                        <DropdownMenuTrigger className="p-2 rounded-lg hover:bg-muted transition-colors outline-none focus:ring-2 focus:ring-primary/20 border border-transparent hover:border-border">
                          <MoreVertical className="h-5 w-5 text-muted-foreground" />
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-56 rounded-xl shadow-xl border-border p-1">
                          <DropdownMenuItem asChild>
                            <Link href={`/orders/${order.id}`} className="cursor-pointer flex items-center gap-2 py-2.5 px-3 rounded-lg font-medium">
                              <FileText className="h-4 w-4" /> View Invoice
                            </Link>
                          </DropdownMenuItem>
                          
                          {order.paymentStatus === 'Pending' && (
                            <DropdownMenuItem 
                              className="cursor-pointer flex items-center gap-2 py-2.5 px-3 rounded-lg font-medium text-success focus:text-success focus:bg-success/10 mt-1"
                              onClick={() => markPaid(order.id)}
                            >
                              <CheckCircle className="h-4 w-4" /> Mark as Paid
                            </DropdownMenuItem>
                          )}
                          
                          <DropdownMenuItem 
                            className="cursor-pointer flex items-center gap-2 py-2.5 px-3 rounded-lg font-medium text-destructive focus:text-destructive focus:bg-destructive/10 mt-1"
                            onClick={() => {
                              if(confirm('Are you sure you want to delete this order?')) {
                                deleteOrder(order.id);
                              }
                            }}
                          >
                            <Trash2 className="h-4 w-4" /> Delete Order
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </Layout>
  );
}
