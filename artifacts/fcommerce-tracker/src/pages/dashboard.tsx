import { useDashboardStats } from "@/hooks/use-orders";
import { Layout } from "@/components/layout";
import { CreateOrderDialog } from "@/components/create-order-dialog";
import { ShoppingBag, TrendingUp, CheckCircle2, Clock } from "lucide-react";
import { Link } from "wouter";

export default function Dashboard() {
  const { data: stats, isLoading } = useDashboardStats();

  if (isLoading) {
    return (
      <Layout>
        <div className="flex h-64 items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent" />
        </div>
      </Layout>
    );
  }

  const formatMoney = (amount: number = 0) => {
    return new Intl.NumberFormat('en-BD', { style: 'currency', currency: 'BDT' }).format(amount);
  };

  return (
    <Layout>
      <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl lg:text-4xl font-display font-bold text-foreground tracking-tight">Dashboard Overview</h1>
          <p className="text-muted-foreground mt-2 text-lg">Here's what's happening with your store today.</p>
        </div>
        <CreateOrderDialog />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <StatCard 
          title="Total Orders" 
          value={stats?.totalOrders || 0} 
          icon={ShoppingBag} 
          colorClass="text-blue-600"
          bgClass="bg-blue-50"
          borderClass="border-t-blue-600"
        />
        <StatCard 
          title="Total Revenue" 
          value={formatMoney(stats?.totalRevenue)} 
          icon={TrendingUp} 
          colorClass="text-primary"
          bgClass="bg-primary/10"
          borderClass="border-t-primary"
        />
        <StatCard 
          title="Paid Revenue" 
          value={formatMoney(stats?.paidRevenue)} 
          icon={CheckCircle2} 
          colorClass="text-success"
          bgClass="bg-success/10"
          borderClass="border-t-success"
        />
        <StatCard 
          title="Pending Revenue" 
          value={formatMoney(stats?.pendingRevenue)} 
          icon={Clock} 
          colorClass="text-amber-600"
          bgClass="bg-amber-50"
          borderClass="border-t-amber-500"
        />
      </div>

      <div className="bg-card rounded-2xl border border-border shadow-md overflow-hidden">
        <div className="p-6 border-b border-border flex justify-between items-center bg-muted/20">
          <h2 className="text-xl font-display font-bold text-foreground">Recent Orders</h2>
          <Link href="/orders" className="text-primary text-sm font-semibold hover:underline bg-primary/5 px-4 py-2 rounded-lg transition-colors hover:bg-primary/10">
            View All
          </Link>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-muted/40 text-muted-foreground text-xs uppercase tracking-widest border-b border-border">
                <th className="p-5 font-bold">Invoice</th>
                <th className="p-5 font-bold">Customer</th>
                <th className="p-5 font-bold">Product</th>
                <th className="p-5 font-bold text-right">Total</th>
                <th className="p-5 font-bold text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {stats?.recentOrders?.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-12 text-center text-muted-foreground">
                    <p className="text-lg font-medium">No recent orders.</p>
                    <p className="text-sm">Time to make some sales!</p>
                  </td>
                </tr>
              ) : (
                stats?.recentOrders?.slice(0, 5).map((order) => (
                  <tr key={order.id} className="hover:bg-muted/30 transition-colors group">
                    <td className="p-5">
                      <Link href={`/orders/${order.id}`} className="font-bold text-primary hover:underline">
                        {order.invoiceNo}
                      </Link>
                    </td>
                    <td className="p-5 font-semibold text-foreground">{order.customerName}</td>
                    <td className="p-5 text-muted-foreground font-medium">{order.productName}</td>
                    <td className="p-5 font-bold text-foreground text-right">{formatMoney(order.total)}</td>
                    <td className="p-5 text-center">
                      <span className={`
                        inline-flex items-center px-3 py-1.5 rounded-full text-xs font-bold shadow-sm
                        ${order.paymentStatus === 'Paid' 
                          ? 'bg-success/15 text-success border border-success/20' 
                          : 'bg-amber-500/15 text-amber-700 border border-amber-500/20'
                        }
                      `}>
                        {order.paymentStatus}
                      </span>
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

function StatCard({ title, value, icon: Icon, colorClass, bgClass, borderClass }: any) {
  return (
    <div className={`bg-card rounded-2xl p-6 border border-border shadow-sm hover:shadow-md transition-shadow border-t-4 ${borderClass}`}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-muted-foreground font-semibold uppercase tracking-wider text-xs">{title}</h3>
        <div className={`p-3 rounded-xl ${bgClass} ${colorClass}`}>
          <Icon className="h-5 w-5" />
        </div>
      </div>
      <div className="text-3xl lg:text-4xl font-display font-bold text-foreground truncate tracking-tight">
        {value}
      </div>
    </div>
  );
}
