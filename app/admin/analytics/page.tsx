'use client';

import { useEffect, useState, useCallback } from 'react';

type AnalyticsData = {
  users: { total: number; newThisWeek: number; newThisMonth: number; activeUsers: number };
  orders: { total: number; pending: number; paid: number; shipped: number; cancelled: number };
  revenue: { total: number; thisWeek: number; thisMonth: number; avgOrderValue: number };
  products: { total: number; inStock: number; lowStock: number; outOfStock: number };
  categories: { total: number };
  recentOrders: Array<{ id: string; createdAt: string; subtotal: string; status: string; user: { email: string } | null }>;
  topProducts: Array<{ name: string; sales: number; revenue: number }>;
  salesByDay: Array<{ date: string; sales: number; revenue: number }>;
};

export default function AnalyticsDashboard() {
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [timeRange, setTimeRange] = useState<'week' | 'month' | 'year'>('month');

  const loadAnalytics = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/admin/analytics?range=${timeRange}`);
      const result = await res.json();
      setData(result);
    } catch (error) {
      console.error('Failed to load analytics:', error);
    }
    setLoading(false);
  }, [timeRange]);

  useEffect(() => {
    loadAnalytics();
  }, [loadAnalytics]);

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="text-center">
          <div className="mx-auto h-16 w-16 animate-spin rounded-full border-4 border-emerald-200 border-t-emerald-600" />
          <p className="mt-4 text-lg text-neutral-600">Loading analytics...</p>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="text-center">
          <p className="text-lg text-neutral-600">Failed to load analytics data</p>
        </div>
      </div>
    );
  }

  const growthRate = data.users.newThisMonth > 0 
    ? ((data.users.newThisMonth / (data.users.total - data.users.newThisMonth)) * 100).toFixed(1)
    : '0';

  const conversionRate = data.orders.total > 0
    ? ((data.orders.paid / data.orders.total) * 100).toFixed(1)
    : '0';

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900">Analytics Dashboard</h1>
          <p className="mt-1 text-xs sm:text-sm text-neutral-600">Comprehensive business insights and metrics</p>
        </div>

        {/* Time Range Selector */}
        <div className="flex items-center gap-1 sm:gap-2 rounded-lg sm:rounded-xl border border-neutral-200 bg-white p-1 shadow-sm">
          <button
            onClick={() => setTimeRange('week')}
            className={`rounded-md sm:rounded-lg px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-semibold transition-all ${timeRange === 'week' ? 'bg-emerald-600 text-white shadow-md' : 'text-neutral-600 hover:bg-neutral-50'}`}
          >
            Week
          </button>
          <button
            onClick={() => setTimeRange('month')}
            className={`rounded-md sm:rounded-lg px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-semibold transition-all ${timeRange === 'month' ? 'bg-emerald-600 text-white shadow-md' : 'text-neutral-600 hover:bg-neutral-50'}`}
          >
            Month
          </button>
          <button
            onClick={() => setTimeRange('year')}
            className={`rounded-md sm:rounded-lg px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-semibold transition-all ${timeRange === 'year' ? 'bg-emerald-600 text-white shadow-md' : 'text-neutral-600 hover:bg-neutral-50'}`}
          >
            Year
          </button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          title="Total Revenue"
          value={`${data.revenue.total.toFixed(0)} TND`}
          change={`+${data.revenue.thisMonth.toFixed(0)} TND this month`}
          icon=""
          gradient="from-yellow-400 to-yellow-600"
          trend="up"
        />
        <MetricCard
          title="Total Orders"
          value={data.orders.total}
          change={`${conversionRate}% conversion rate`}
          icon=""
          gradient="from-blue-500 to-cyan-500"
          trend="up"
        />
        <MetricCard
          title="Total Customers"
          value={data.users.total}
          change={`+${data.users.newThisMonth} this month`}
          icon=""
          gradient="from-violet-500 to-purple-500"
          trend="up"
        />
        <MetricCard
          title="Avg Order Value"
          value={`${data.revenue.avgOrderValue.toFixed(2)} TND`}
          change={`${data.orders.total} total orders`}
          icon=""
          gradient="from-yellow-400 to-yellow-600"
          trend="neutral"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-2">
        {/* Revenue Chart */}
        <ChartCard title="Revenue Overview" icon="">
          <div className="space-y-4">
            <RevenueBar label="This Week" value={data.revenue.thisWeek} max={data.revenue.thisMonth} color="yellow" />
            <RevenueBar label="This Month" value={data.revenue.thisMonth} max={data.revenue.total} color="blue" />
            <RevenueBar label="Total" value={data.revenue.total} max={data.revenue.total} color="violet" />
          </div>
        </ChartCard>

        {/* Orders Status */}
        <ChartCard title="Orders Status" icon="">
          <div className="space-y-4">
            <StatusBar label="Pending" value={data.orders.pending} total={data.orders.total} color="yellow" icon="" />
            <StatusBar label="Paid" value={data.orders.paid} total={data.orders.total} color="yellow" icon="" />
            <StatusBar label="Shipped" value={data.orders.shipped} total={data.orders.total} color="blue" icon="" />
            <StatusBar label="Cancelled" value={data.orders.cancelled} total={data.orders.total} color="red" icon="" />
          </div>
        </ChartCard>
      </div>

      {/* Products & Users Stats */}
      <div className="grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-2">
        {/* Product Inventory */}
        <ChartCard title="Product Inventory" icon="">
          <div className="space-y-4">
            <InventoryBar label="In Stock" value={data.products.inStock} total={data.products.total} color="yellow" />
            <InventoryBar label="Low Stock" value={data.products.lowStock} total={data.products.total} color="yellow" />
            <InventoryBar label="Out of Stock" value={data.products.outOfStock} total={data.products.total} color="red" />
            <div className="mt-3 sm:mt-4 rounded-lg sm:rounded-xl bg-neutral-50 p-3 sm:p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs sm:text-sm font-semibold text-neutral-700">Total Products</span>
                <span className="text-xl sm:text-2xl font-bold text-neutral-900">{data.products.total}</span>
              </div>
            </div>
          </div>
        </ChartCard>

        {/* User Growth */}
        <ChartCard title="User Growth" icon="">
          <div className="space-y-4">
            <GrowthBar label="New This Week" value={data.users.newThisWeek} color="blue" />
            <GrowthBar label="New This Month" value={data.users.newThisMonth} color="yellow" />
            <GrowthBar label="Active Users" value={data.users.activeUsers} color="violet" />
            <div className="mt-3 sm:mt-4 rounded-lg sm:rounded-xl bg-gradient-to-r from-yellow-50 to-yellow-100 p-3 sm:p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs sm:text-sm font-semibold text-yellow-700">Growth Rate</span>
                <span className="text-xl sm:text-2xl font-bold text-yellow-900">+{growthRate}%</span>
              </div>
            </div>
          </div>
        </ChartCard>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-2">
        {/* Recent Orders */}
        <div className="rounded-xl sm:rounded-2xl border border-neutral-200/60 bg-white shadow-lg">
          <div className="border-b border-neutral-200/60 bg-gradient-to-r from-neutral-50 to-white px-4 sm:px-6 py-3 sm:py-4">
            <h3 className="text-base sm:text-lg font-bold text-neutral-900">Recent Orders</h3>
            <p className="text-xs text-neutral-600">Latest {data.recentOrders.length} orders</p>
          </div>
          <div className="divide-y divide-neutral-200/60">
            {data.recentOrders.slice(0, 5).map((order) => (
              <div key={order.id} className="flex flex-col sm:flex-row items-start sm:items-center justify-between px-4 sm:px-6 py-3 sm:py-4 gap-2 sm:gap-0 transition-colors hover:bg-neutral-50/50">
                <div className="flex-1 min-w-0">
                  <div className="text-xs sm:text-sm font-medium text-neutral-900 truncate">{order.user?.email || 'Guest'}</div>
                  <div className="text-xs text-neutral-500">{new Date(order.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</div>
                </div>
                <div className="flex items-center gap-2 sm:gap-3">
                  <OrderStatusBadge status={order.status} />
                  <div className="text-xs sm:text-sm font-bold text-emerald-700 whitespace-nowrap">{Number(order.subtotal).toFixed(2)} TND</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Stats */}
        <div className="rounded-xl sm:rounded-2xl border border-neutral-200/60 bg-white shadow-lg">
          <div className="border-b border-neutral-200/60 bg-gradient-to-r from-neutral-50 to-white px-4 sm:px-6 py-3 sm:py-4">
            <h3 className="text-base sm:text-lg font-bold text-neutral-900">Quick Stats</h3>
            <p className="text-xs text-neutral-600">Key performance indicators</p>
          </div>
          <div className="p-4 sm:p-6">
            <div className="space-y-3 sm:space-y-4">
              <QuickStat label="Categories" value={data.categories.total} icon="" color="violet" />
              <QuickStat label="Products" value={data.products.total} icon="" color="blue" />
              <QuickStat label="Customers" value={data.users.total} icon="" color="yellow" />
              <QuickStat label="Orders" value={data.orders.total} icon="" color="yellow" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Components
function MetricCard({ title, value, change, icon, gradient, trend }: { title: string; value: string | number; change: string; icon: string; gradient: string; trend: 'up' | 'down' | 'neutral' }) {
  return (
    <div className="group relative overflow-hidden rounded-xl sm:rounded-2xl border border-neutral-200/60 bg-white p-4 sm:p-6 shadow-lg transition-all hover:shadow-xl">
      <div className={`absolute -right-6 -top-6 h-20 w-20 sm:h-24 sm:w-24 rounded-full bg-gradient-to-br ${gradient} opacity-10 blur-2xl transition-all group-hover:opacity-20`} />
      <div className="relative">
        <div className="flex items-start justify-between">
          <div className="flex-1 min-w-0">
            <div className="text-xs font-semibold uppercase tracking-wide text-neutral-500 truncate">{title}</div>
            <div className="mt-1 sm:mt-2 text-2xl sm:text-3xl font-bold text-neutral-900 truncate">{value}</div>
            <div className={`mt-1 sm:mt-2 flex items-center gap-1 text-xs font-medium truncate ${trend === 'up' ? 'text-emerald-600' : trend === 'down' ? 'text-red-600' : 'text-neutral-600'}`}>
              {trend === 'up' && <span>↗</span>}
              {trend === 'down' && <span>↘</span>}
              <span className="truncate">{change}</span>
            </div>
          </div>
          <div className="text-2xl sm:text-3xl flex-shrink-0 ml-2">{icon}</div>
        </div>
      </div>
    </div>
  );
}

function ChartCard({ title, icon, children }: { title: string; icon: string; children: React.ReactNode }) {
  return (
    <div className="rounded-xl sm:rounded-2xl border border-neutral-200/60 bg-white shadow-lg">
      <div className="border-b border-neutral-200/60 bg-gradient-to-r from-neutral-50 to-white px-4 sm:px-6 py-3 sm:py-4">
        <div className="flex items-center gap-2">
          <span className="text-lg sm:text-xl">{icon}</span>
          <h3 className="text-base sm:text-lg font-bold text-neutral-900 truncate">{title}</h3>
        </div>
      </div>
      <div className="p-4 sm:p-6">{children}</div>
    </div>
  );
}

function RevenueBar({ label, value, max, color }: { label: string; value: number; max: number; color: string }) {
  const percentage = max > 0 ? (value / max) * 100 : 0;
  const colorMap: Record<string, string> = {
    emerald: 'bg-emerald-500',
    blue: 'bg-blue-500',
    violet: 'bg-violet-500',
  };
  
  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <span className="text-xs sm:text-sm font-medium text-neutral-700">{label}</span>
        <span className="text-xs sm:text-sm font-bold text-neutral-900 whitespace-nowrap">{value.toFixed(0)} TND</span>
      </div>
      <div className="h-2 sm:h-3 overflow-hidden rounded-full bg-neutral-100">
        <div className={`h-full rounded-full ${colorMap[color]} transition-all duration-500`} style={{ width: `${percentage}%` }} />
      </div>
    </div>
  );
}

function StatusBar({ label, value, total, color, icon }: { label: string; value: number; total: number; color: string; icon: string }) {
  const percentage = total > 0 ? (value / total) * 100 : 0;
  const colorMap: Record<string, string> = {
    yellow: 'bg-yellow-500',
    blue: 'bg-blue-500',
    red: 'bg-red-500',
  };

  return (
    <div>
      <div className="mb-1 sm:mb-2 flex items-center justify-between gap-2">
        <div className="flex items-center gap-1 sm:gap-2 min-w-0">
          {icon && <span className="flex-shrink-0">{icon}</span>}
          <span className="text-xs sm:text-sm font-medium text-neutral-700 truncate">{label}</span>
        </div>
        <span className="text-xs sm:text-sm font-bold text-neutral-900 whitespace-nowrap">{value} ({percentage.toFixed(0)}%)</span>
      </div>
      <div className="h-2 sm:h-3 overflow-hidden rounded-full bg-neutral-100">
        <div className={`h-full rounded-full ${colorMap[color]} transition-all duration-500`} style={{ width: `${percentage}%` }} />
      </div>
    </div>
  );
}

function InventoryBar({ label, value, total, color }: { label: string; value: number; total: number; color: string }) {
  const percentage = total > 0 ? (value / total) * 100 : 0;
  const colorMap: Record<string, string> = {
    yellow: 'bg-yellow-500',
    red: 'bg-red-500',
  };

  return (
    <div>
      <div className="mb-1 sm:mb-2 flex items-center justify-between gap-2">
        <span className="text-xs sm:text-sm font-medium text-neutral-700 truncate">{label}</span>
        <span className="text-xs sm:text-sm font-bold text-neutral-900 whitespace-nowrap">{value} ({percentage.toFixed(0)}%)</span>
      </div>
      <div className="h-2 sm:h-3 overflow-hidden rounded-full bg-neutral-100">
        <div className={`h-full rounded-full ${colorMap[color]} transition-all duration-500`} style={{ width: `${percentage}%` }} />
      </div>
    </div>
  );
}

function GrowthBar({ label, value, color }: { label: string; value: number; color: string }) {
  const colorMap: Record<string, string> = {
    blue: 'bg-blue-500',
    emerald: 'bg-emerald-500',
    violet: 'bg-violet-500',
  };

  return (
    <div>
      <div className="mb-1 sm:mb-2 flex items-center justify-between gap-2">
        <span className="text-xs sm:text-sm font-medium text-neutral-700 truncate">{label}</span>
        <span className="text-xs sm:text-sm font-bold text-neutral-900 whitespace-nowrap">{value}</span>
      </div>
      <div className="h-2 sm:h-3 overflow-hidden rounded-full bg-neutral-100">
        <div className={`h-full rounded-full ${colorMap[color]} transition-all duration-500`} style={{ width: `${Math.min(value * 2, 100)}%` }} />
      </div>
    </div>
  );
}

function OrderStatusBadge({ status }: { status: string }) {
  const map: Record<string, { bg: string; text: string; label: string }> = {
    PENDING: { bg: 'bg-yellow-100', text: 'text-yellow-700', label: 'Pending' },
    PAID: { bg: 'bg-yellow-100', text: 'text-yellow-700', label: 'Paid' },
    SHIPPED: { bg: 'bg-yellow-100', text: 'text-yellow-700', label: 'Shipped' },
    CANCELLED: { bg: 'bg-red-100', text: 'text-red-700', label: 'Cancelled' },
  };
  const style = map[status] || { bg: 'bg-neutral-100', text: 'text-neutral-700', label: status };

  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-2 sm:px-2.5 py-0.5 sm:py-1 text-xs font-semibold ${style.bg} ${style.text} whitespace-nowrap`}>
      <span className="hidden sm:inline">{style.label}</span>
    </span>
  );
}

function QuickStat({ label, value, icon, color }: { label: string; value: number; icon: string; color: string }) {
  const colorMap: Record<string, string> = {
    violet: 'from-yellow-400 to-yellow-600',
    blue: 'from-yellow-400 to-yellow-600',
    yellow: 'from-yellow-400 to-yellow-600',
  };

  return (
    <div className="flex items-center justify-between rounded-lg sm:rounded-xl border border-neutral-200/60 bg-gradient-to-r from-neutral-50 to-white p-3 sm:p-4 transition-all hover:shadow-md">
      <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
        <div className={`flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-lg sm:rounded-xl bg-gradient-to-br ${colorMap[color]} shadow-lg flex-shrink-0`}>
          {icon && <span className="text-xl sm:text-2xl">{icon}</span>}
          {!icon && <div className="h-2 w-2 rounded-full bg-white"></div>}
        </div>
        <div className="min-w-0">
          <div className="text-xs font-semibold uppercase tracking-wide text-neutral-500 truncate">{label}</div>
          <div className="text-xl sm:text-2xl font-bold text-neutral-900 truncate">{value}</div>
        </div>
      </div>
    </div>
  );
}


