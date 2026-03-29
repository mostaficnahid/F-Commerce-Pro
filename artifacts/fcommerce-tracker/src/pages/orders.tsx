import { useState } from "react";
import { useOrders, useOrderMutations } from "@/hooks/use-orders";
import { Layout } from "@/components/layout";
import { CreateOrderDialog } from "@/components/create-order-dialog";
import { Link } from "wouter";
import { 
  Search, Download, Trash2, CheckCircle, 
  MoreVertical, FileText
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

  return (
    <Layout>
      <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold text-foreground">All Orders</h1>
          <p className="text-muted-foreground mt-1">Manage and track your sales</p>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={exportCsv}
            className="flex items-center gap-2 px-4 py-2 bg-secondary text-secondary-foreground hover:bg-secondary/80 rounded-xl font-semibold transition-colors"
          >
            <Download className="h-4 w-4" />
            Export CSV
          </button>
          <CreateOrderDialog />
        </div>
      </div>

      <div className="bg-card rounded-2xl border border-border shadow-sm overflow-hidden flex flex-col">
        {/* Toolbar */}
        <div className="p-4 border-b border-border bg-muted/20 flex flex-col sm:flex-row gap-4 items-center justify-between">
          <div className="relative w-full sm:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input 
              type="text" 
              placeholder="Search invoice, customer, product..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-background border border-input focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
            />
          </div>
          <div className="flex gap-2 w-full sm:w-auto">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as any)}
              className="w-full sm:w-40 px-3 py-2.5 rounded-xl bg-background border border-input focus:ring-2 focus:ring-primary outline-none text-sm"
            >
              <option value="">All Statuses</option>
              <option value="Pending">Pending</option>
              <option value="Paid">Paid</option>
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto flex-1">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr className="bg-muted/40 text-muted-foreground text-sm uppercase tracking-wider">
                <th className="p-4 font-semibold">Invoice</th>
                <th className="p-4 font-semibold">Customer</th>
                <th className="p-4 font-semibold">Product</th>
                <th className="p-4 font-semibold">Payment</th>
                <th className="p-4 font-semibold">Source</th>
                <th className="p-4 font-semibold text-right">Total</th>
                <th className="p-4 font-semibold text-center">Actions</th>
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
                  <td colSpan={7} className="p-12 text-center text-muted-foreground">
                    <Package2 className="h-12 w-12 mx-auto mb-4 opacity-20" />
                    <p className="text-lg font-medium">No orders found</p>
                    <p className="text-sm mt-1">Try adjusting your filters or create a new order.</p>
                  </td>
                </tr>
              ) : (
                data?.orders?.map((order) => (
                  <tr key={order.id} className="hover:bg-muted/30 transition-colors group">
                    <td className="p-4">
                      <div className="flex flex-col">
                        <Link href={`/orders/${order.id}`} className="font-bold text-primary hover:underline">
                          {order.invoiceNo}
                        </Link>
                        <span className="text-xs text-muted-foreground mt-0.5">
                          {new Date(order.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="font-medium text-foreground">{order.customerName}</div>
                      <div className="text-xs text-muted-foreground">{order.phone}</div>
                    </td>
                    <td className="p-4">
                      <div className="text-foreground">{order.productName}</div>
                      <div className="text-xs text-muted-foreground">Qty: {order.quantity} × {formatMoney(order.unitPrice)}</div>
                    </td>
                    <td className="p-4">
                      <div className="flex flex-col items-start gap-1.5">
                        <span className={`
                          inline-flex items-center px-2 py-0.5 rounded-md text-xs font-bold
                          ${order.paymentStatus === 'Paid' ? 'bg-success/15 text-success' : 'bg-amber-500/15 text-amber-600'}
                        `}>
                          {order.paymentStatus}
                        </span>
                        <span className="text-xs text-muted-foreground">{order.paymentMethod}</span>
                      </div>
                    </td>
                    <td className="p-4 text-sm text-muted-foreground">
                      {order.sourceChannel}
                    </td>
                    <td className="p-4 font-bold text-foreground text-right text-base">
                      {formatMoney(order.total)}
                    </td>
                    <td className="p-4 text-center">
                      <DropdownMenu>
                        <DropdownMenuTrigger className="p-2 rounded-lg hover:bg-muted transition-colors outline-none focus:ring-2 focus:ring-primary/20">
                          <MoreVertical className="h-5 w-5 text-muted-foreground" />
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-48 rounded-xl shadow-xl border-border">
                          <DropdownMenuItem asChild>
                            <Link href={`/orders/${order.id}`} className="cursor-pointer flex items-center gap-2 py-2.5">
                              <FileText className="h-4 w-4" /> View Invoice
                            </Link>
                          </DropdownMenuItem>
                          
                          {order.paymentStatus === 'Pending' && (
                            <DropdownMenuItem 
                              className="cursor-pointer flex items-center gap-2 py-2.5 text-success focus:text-success focus:bg-success/10"
                              onClick={() => markPaid(order.id)}
                            >
                              <CheckCircle className="h-4 w-4" /> Mark as Paid
                            </DropdownMenuItem>
                          )}
                          
                          <DropdownMenuItem 
                            className="cursor-pointer flex items-center gap-2 py-2.5 text-destructive focus:text-destructive focus:bg-destructive/10"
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

function Package2(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 9h18v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9Z" />
      <path d="m3 9 2.45-4.9A2 2 0 0 1 7.24 3h9.52a2 2 0 0 1 1.8 1.1L21 9" />
      <path d="M12 3v6" />
    </svg>
  );
}
