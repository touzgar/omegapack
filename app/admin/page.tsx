import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const [usersCount, productsCount, ordersCount, revenue] = await Promise.all([
    prisma.user.count(),
    prisma.product.count(),
    prisma.order.count(),
    prisma.order.aggregate({
      _sum: { subtotal: true },
      where: { status: { in: ["PAID", "SHIPPED"] } },
    }),
  ]);

  const recentOrders = await prisma.order.findMany({
    orderBy: { createdAt: "desc" },
    take: 6,
    include: { user: { select: { email: true } }, items: true },
  });

  const revenueValue = Number(revenue._sum.subtotal || 0);

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Page header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900">Tableau de bord</h1>
        <p className="mt-1 text-xs sm:text-sm text-neutral-600">Vue d&apos;ensemble de votre activité</p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-1 gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Utilisateurs"
          value={usersCount}
          badge="Total"
          icon=""
          gradient="from-yellow-400 to-yellow-600"
        />
        <StatCard
          title="Produits"
          value={productsCount}
          badge="Actifs"
          icon=""
          gradient="from-yellow-400 to-yellow-600"
        />
        <StatCard
          title="Commandes"
          value={ordersCount}
          badge="Toutes"
          icon=""
          gradient="from-yellow-400 to-yellow-600"
        />
        <StatCard
          title="Chiffre d'affaires"
          value={`${Number(revenueValue).toFixed(2)} TND`}
          badge="Payé/Expédié"
          icon=""
          gradient="from-yellow-400 to-yellow-600"
        />
      </div>

      {/* Recent orders */}
      <section className="overflow-hidden rounded-xl sm:rounded-2xl border border-neutral-200/60 bg-white/80 shadow-lg backdrop-blur">
        <div className="border-b border-neutral-200/60 bg-gradient-to-r from-neutral-50 to-white px-4 sm:px-6 py-3 sm:py-4">
          <h2 className="text-base sm:text-lg font-bold text-neutral-900">Commandes récentes</h2>
          <p className="text-xs text-neutral-600">Les dernières commandes passées</p>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="border-b border-neutral-200/60 bg-neutral-50/50 text-left text-xs font-semibold uppercase tracking-wide text-neutral-600">
                <th className="px-3 sm:px-6 py-2 sm:py-3">ID</th>
                <th className="px-3 sm:px-6 py-2 sm:py-3">Client</th>
                <th className="px-3 sm:px-6 py-2 sm:py-3">Statut</th>
                <th className="px-3 sm:px-6 py-2 sm:py-3 hidden sm:table-cell">Articles</th>
                <th className="px-3 sm:px-6 py-2 sm:py-3">Total</th>
                <th className="px-3 sm:px-6 py-2 sm:py-3 hidden md:table-cell">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200/60">
              {recentOrders.map((o) => (
                <tr key={o.id} className="transition-colors hover:bg-neutral-50/50">
                  <td className="px-3 sm:px-6 py-3 sm:py-4 font-mono text-xs text-neutral-500">{o.id.slice(0, 8)}</td>
                  <td className="px-3 sm:px-6 py-3 sm:py-4 text-xs sm:text-sm font-medium text-neutral-900 max-w-[120px] sm:max-w-none truncate">{o.user?.email ?? "Invité"}</td>
                  <td className="px-3 sm:px-6 py-3 sm:py-4"><StatusBadge status={o.status} /></td>
                  <td className="px-3 sm:px-6 py-3 sm:py-4 text-xs sm:text-sm text-neutral-700 hidden sm:table-cell">{o.items.length}</td>
                  <td className="px-3 sm:px-6 py-3 sm:py-4 text-xs sm:text-sm font-semibold text-neutral-900 whitespace-nowrap">{Number(o.subtotal).toFixed(2)} TND</td>
                  <td className="px-3 sm:px-6 py-3 sm:py-4 text-xs sm:text-sm text-neutral-600 hidden md:table-cell whitespace-nowrap">{o.createdAt.toLocaleDateString('fr-FR')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

function StatCard({ title, value, badge, icon, gradient }: { title: string; value: string | number; badge?: string; icon: string; gradient: string }) {
  return (
    <div className="group relative overflow-hidden rounded-xl sm:rounded-2xl border border-neutral-200/60 bg-white p-4 sm:p-6 shadow-lg transition-all hover:shadow-xl">
      <div className={`absolute -right-6 -top-6 h-20 w-20 sm:h-24 sm:w-24 rounded-full bg-gradient-to-br ${gradient} opacity-10 blur-2xl transition-all group-hover:opacity-20`} />
      <div className="relative">
        <div className="flex items-start justify-between">
          <div className="min-w-0 flex-1">
            <div className="text-xs font-semibold uppercase tracking-wide text-neutral-500 truncate">{badge}</div>
            <div className="mt-1 text-xs sm:text-sm font-medium text-neutral-700 truncate">{title}</div>
          </div>
          {icon && <div className="text-2xl sm:text-3xl flex-shrink-0 ml-2">{icon}</div>}
        </div>
        <div className="mt-3 sm:mt-4 text-2xl sm:text-3xl font-bold text-neutral-900 truncate">{value}</div>
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const map: Record<string, { bg: string; text: string; label: string }> = {
    PENDING: { bg: "bg-yellow-100", text: "text-yellow-700", label: "En attente" },
    PAID: { bg: "bg-emerald-100", text: "text-emerald-700", label: "Payé" },
    SHIPPED: { bg: "bg-sky-100", text: "text-sky-700", label: "Expédié" },
    CANCELLED: { bg: "bg-red-100", text: "text-red-700", label: "Annulé" },
  };
  const style = map[status] || { bg: "bg-neutral-100", text: "text-neutral-700", label: status };
  return (
    <span className={`inline-flex items-center rounded-full px-2 sm:px-3 py-0.5 sm:py-1 text-xs font-semibold ${style.bg} ${style.text} whitespace-nowrap`}>
      {style.label}
    </span>
  );
}

