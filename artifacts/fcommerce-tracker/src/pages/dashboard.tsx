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
          <h1 className="text-3xl font-display font-bold text-foreground">Dashboard Overview</h1>
          <p className="text-muted-foreground mt-1">Here's what's happening with your store today.</p>
        </div>
        <CreateOrderDialog />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <StatCard 
          title="Total Orders" 
          value={stats?.totalOrders || 0} 
          icon={ShoppingBag} 
          colorClass="text-blue-500"
          bgClass="bg-blue-500/10"
        />
        <StatCard 
          title="Total Revenue" 
          value={formatMoney(stats?.totalRevenue)} 
          icon={TrendingUp} 
          colorClass="text-primary"
          bgClass="bg-primary/10"
        />
        <StatCard 
          title="Paid Revenue" 
          value={formatMoney(stats?.paidRevenue)} 
          icon={CheckCircle2} 
          colorClass="text-success"
          bgClass="bg-success/10"
        />
        <StatCard 
          title="Pending Revenue" 
          value={formatMoney(stats?.pendingRevenue)} 
          icon={Clock} 
          colorClass="text-amber-500"
          bgClass="bg-amber-500/10"
        />
      </div>

      <div className="bg-card rounded-2xl border border-border shadow-sm overflow-hidden">
        <div className="p-6 border-b border-border flex justify-between items-center">
          <h2 className="text-xl font-display font-bold text-foreground">Recent Orders</h2>
          <Link href="/orders" className="text-primary text-sm font-semibold hover:underline">
            View All
          </Link>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-muted/50 text-muted-foreground text-sm uppercase tracking-wider">
                <th className="p-4 font-semibold">Invoice</th>
                <th className="p-4 font-semibold">Customer</th>
                <th className="p-4 font-semibold">Product</th>
                <th className="p-4 font-semibold text-right">Total</th>
                <th className="p-4 font-semibold text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {stats?.recentOrders?.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-muted-foreground">
                    No recent orders. Time to make some sales!
                  </td>
                </tr>
              ) : (
                stats?.recentOrders?.slice(0, 5).map((order) => (
                  <tr key={order.id} className="hover:bg-muted/30 transition-colors group">
                    <td className="p-4">
                      <Link href={`/orders/${order.id}`} className="font-semibold text-primary hover:underline">
                        {order.invoiceNo}
                      </Link>
                    </td>
                    <td className="p-4 font-medium text-foreground">{order.customerName}</td>
                    <td className="p-4 text-muted-foreground">{order.productName}</td>
                    <td className="p-4 font-semibold text-foreground text-right">{formatMoney(order.total)}</td>
                    <td className="p-4 text-center">
                      <span className={`
                        inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold
                        ${order.paymentStatus === 'Paid' 
                          ? 'bg-success/15 text-success' 
                          : 'bg-amber-500/15 text-amber-600'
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

function StatCard({ title, value, icon: Icon, colorClass, bgClass }: any) {
  return (
    <div className="bg-card rounded-2xl p-6 border border-border shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-muted-foreground font-medium">{title}</h3>
        <div className={`p-3 rounded-xl ${bgClass} ${colorClass}`}>
          <Icon className="h-5 w-5" />
        </div>
      </div>
      <div className="text-2xl lg:text-3xl font-display font-bold text-foreground truncate">
        {value}
      </div>
    </div>
  );
}
