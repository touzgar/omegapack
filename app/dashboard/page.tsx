"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Link from "next/link";

interface Order {
  id: string;
  status: string;
  subtotal: number;
  createdAt: string;
}

interface MonthlyData {
  month: string;
  orders: number;
  amount: number;
}

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [animatedStats, setAnimatedStats] = useState({
    totalOrders: 0,
    pendingOrders: 0,
    completedOrders: 0,
    totalSpent: 0,
  });

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
  }, [status, router]);

  useEffect(() => {
    if (session?.user) {
      // Fetch user's orders
      fetch("/api/user/orders")
        .then((res) => res.json())
        .then((data) => {
          setOrders(data.orders || []);
          setLoading(false);
        })
        .catch((error) => {
          console.error("Error fetching orders:", error);
          setLoading(false);
        });
    }
  }, [session]);

  // Calculate stats
  const totalOrders = orders.length;
  const pendingOrders = orders.filter((o) => o.status === "PENDING").length;
  const completedOrders = orders.filter((o) => o.status === "PAID" || o.status === "SHIPPED").length;
  const totalSpent = orders.reduce((sum, o) => sum + Number(o.subtotal), 0);

  // Animate stats on load - MUST be before conditional returns
  useEffect(() => {
    if (orders.length > 0) {
      const duration = 1000;
      const steps = 30;
      const interval = duration / steps;

      let currentStep = 0;
      const timer = setInterval(() => {
        currentStep++;
        const progress = currentStep / steps;

        setAnimatedStats({
          totalOrders: Math.floor(totalOrders * progress),
          pendingOrders: Math.floor(pendingOrders * progress),
          completedOrders: Math.floor(completedOrders * progress),
          totalSpent: totalSpent * progress,
        });

        if (currentStep >= steps) {
          clearInterval(timer);
          setAnimatedStats({
            totalOrders,
            pendingOrders,
            completedOrders,
            totalSpent,
          });
        }
      }, interval);

      return () => clearInterval(timer);
    }
  }, [orders, totalOrders, pendingOrders, completedOrders, totalSpent]);

  if (status === "loading" || loading) {
    return (
      <div className="min-h-screen bg-neutral-50 dark:bg-neutral-950">
        <Navbar />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12 sm:py-16">
          <div className="flex items-center justify-center">
            <div className="h-12 w-12 animate-spin rounded-full border-4 border-yellow-500 border-t-transparent"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!session) {
    return null;
  }

  // Calculate monthly data for chart
  const monthlyData: MonthlyData[] = [];
  const last6Months = Array.from({ length: 6 }, (_, i) => {
    const date = new Date();
    date.setMonth(date.getMonth() - (5 - i));
    return date;
  });

  last6Months.forEach((date) => {
    const monthOrders = orders.filter((order) => {
      const orderDate = new Date(order.createdAt);
      return (
        orderDate.getMonth() === date.getMonth() &&
        orderDate.getFullYear() === date.getFullYear()
      );
    });

    monthlyData.push({
      month: date.toLocaleDateString("fr-FR", { month: "short" }),
      orders: monthOrders.length,
      amount: monthOrders.reduce((sum, o) => sum + Number(o.subtotal), 0),
    });
  });

  const maxMonthlyOrders = Math.max(...monthlyData.map((d) => d.orders), 1);
  const maxMonthlyAmount = Math.max(...monthlyData.map((d) => d.amount), 1);

  return (
    <div className="min-h-screen" style={{ background: 'linear-gradient(to bottom right, #fafafa, #fffef0, #fffde0)' }}>
      <Navbar />

      {/* Animated Background Gradient - Yellow Theme */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-40 -right-40 h-96 w-96 animate-pulse rounded-full blur-3xl" style={{ background: 'radial-gradient(circle, rgba(37,99,235,0.15), transparent)' }}></div>
        <div className="absolute -bottom-40 -left-40 h-96 w-96 animate-pulse rounded-full blur-3xl" style={{ background: 'radial-gradient(circle, rgba(29,78,216,0.15), transparent)', animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 animate-pulse rounded-full blur-3xl" style={{ background: 'radial-gradient(circle, rgba(204,204,0,0.15), transparent)', animationDelay: '2s' }}></div>

        {/* Floating Particles */}
        <div className="absolute top-20 left-20 h-3 w-3 rounded-full animate-float" style={{ background: '#2563EB', animationDelay: '0s' }}></div>
        <div className="absolute top-40 right-40 h-2 w-2 rounded-full animate-float" style={{ background: '#1D4ED8', animationDelay: '1s' }}></div>
        <div className="absolute bottom-40 left-60 h-4 w-4 rounded-full animate-float" style={{ background: '#1D4ED8', animationDelay: '2s' }}></div>
        <div className="absolute top-60 right-20 h-2 w-2 rounded-full animate-bounce-slow" style={{ background: '#2563EB', animationDelay: '0.5s' }}></div>
        <div className="absolute bottom-20 right-60 h-3 w-3 rounded-full animate-bounce-slow" style={{ background: '#1D4ED8', animationDelay: '1.5s' }}></div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-6 sm:py-8">
        {/* Welcome Section with Glassmorphism */}
        <div className="mb-6 sm:mb-8 animate-in fade-in slide-in-from-top-4 duration-700">
          <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl border border-white/20 bg-white/40 p-6 sm:p-8 shadow-2xl backdrop-blur-xl">
            {/* Animated gradient border */}
            <div className="absolute inset-0 -z-10 opacity-20 blur-xl" style={{ background: 'linear-gradient(to right, #2563EB, #1D4ED8, #1D4ED8)' }}></div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sm:gap-0">
              <div className="relative">
                <div className="absolute -left-4 -top-4 h-24 w-24 animate-pulse rounded-full opacity-20 blur-2xl" style={{ background: 'linear-gradient(to bottom right, #2563EB, #1D4ED8)' }}></div>
                <h1 className="relative text-3xl sm:text-4xl lg:text-5xl font-black text-transparent bg-clip-text" style={{ backgroundImage: 'linear-gradient(to right, #2563EB, #1D4ED8, #1D4ED8)' }}>
                  Bonjour, {session.user?.name || "Utilisateur"}
                </h1>
                <p className="mt-2 sm:mt-3 text-base sm:text-lg lg:text-xl font-medium" style={{ color: '#1D4ED8' }}>
                  Bienvenue dans votre espace personnel
                </p>
              </div>
              <div className="hidden md:block">
                <div className="group relative overflow-hidden rounded-2xl border border-white/30 p-4 lg:p-6 shadow-2xl transition-all hover:scale-105" style={{ background: 'linear-gradient(to bottom right, #2563EB, #1D4ED8, #1D4ED8)' }}>
                  <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent opacity-0 transition-opacity group-hover:opacity-100"></div>
                  <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/10 blur-2xl"></div>
                  <p className="relative text-xs sm:text-sm font-bold uppercase tracking-wider text-white/90">Membre depuis</p>
                  <p className="relative text-2xl lg:text-3xl font-black text-white drop-shadow-lg">
                    {new Date((session.user as { createdAt?: string })?.createdAt || Date.now()).toLocaleDateString("fr-FR", { month: "short", year: "numeric" })}
                  </p>
                  <div className="absolute bottom-2 right-2 text-3xl lg:text-4xl opacity-20">⭐</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Statistics Cards with 3D Effect */}
        <div className="mb-6 sm:mb-8 grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {/* Total Orders - 3D Card */}
          <div className="group perspective-1000 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100">
            <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl border border-white/50 p-4 sm:p-6 shadow-2xl transition-all duration-500 hover:-translate-y-2" style={{ background: 'linear-gradient(to bottom right, #2563EB, #1D4ED8)' }}>
              {/* Shine effect */}
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent opacity-0 transition-opacity group-hover:opacity-100"></div>

              {/* Floating particles */}
              <div className="absolute right-4 top-4 h-2 w-2 animate-ping rounded-full bg-white/50"></div>
              <div className="absolute right-8 top-8 h-1.5 w-1.5 animate-ping rounded-full bg-white/30" style={{ animationDelay: '0.5s' }}></div>

              <div className="relative mb-3 sm:mb-4 flex items-center justify-between">
                <span className="text-xs sm:text-sm font-bold uppercase tracking-widest text-white/90">Total Commandes</span>
                <div className="rounded-xl sm:rounded-2xl bg-white/20 p-2 sm:p-3 shadow-lg backdrop-blur-sm transition-all duration-500 group-hover:rotate-12 group-hover:scale-110">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2.5}
                    stroke="currentColor"
                    className="h-5 w-5 sm:h-7 sm:w-7 text-white drop-shadow-lg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z"
                    />
                  </svg>
                </div>
              </div>
              <p className="relative mb-2 sm:mb-3 text-3xl sm:text-4xl lg:text-5xl font-black text-white drop-shadow-2xl">{animatedStats.totalOrders}</p>
              <div className="relative h-2 w-full overflow-hidden rounded-full bg-white/20 backdrop-blur-sm">
                <div className="h-full shadow-lg transition-all duration-1000" style={{ width: `${(totalOrders / Math.max(totalOrders, 10)) * 100}%`, background: 'linear-gradient(to right, white, #FFFFCC, white)' }}></div>
              </div>

              {/* Glow effect */}
              <div className="absolute -bottom-10 -right-10 h-40 w-40 rounded-full blur-3xl transition-all" style={{ background: 'radial-gradient(circle, rgba(37,99,235,0.3), transparent)' }}></div>
            </div>
          </div>

          {/* Pending Orders - 3D Card */}
          <div className="group perspective-1000 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200">
            <div className="relative overflow-hidden rounded-3xl border border-white/50 p-6 shadow-2xl transition-all duration-500 hover:-translate-y-2" style={{ background: 'linear-gradient(to bottom right, #2563EB, #1D4ED8)' }}>
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent opacity-0 transition-opacity group-hover:opacity-100"></div>

              <div className="absolute right-4 top-4 h-2 w-2 animate-ping rounded-full bg-white/50"></div>
              <div className="absolute right-8 top-8 h-1.5 w-1.5 animate-ping rounded-full bg-white/30" style={{ animationDelay: '0.5s' }}></div>

              <div className="relative mb-4 flex items-center justify-between">
                <span className="text-sm font-bold uppercase tracking-widest text-white/90">En Attente</span>
                <div className="rounded-2xl bg-white/20 p-3 shadow-lg backdrop-blur-sm transition-all duration-500 group-hover:rotate-12 group-hover:scale-110">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2.5}
                    stroke="currentColor"
                    className="h-7 w-7 text-white drop-shadow-lg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                    />
                  </svg>
                </div>
              </div>
              <p className="relative mb-3 text-5xl font-black text-white drop-shadow-2xl">{animatedStats.pendingOrders}</p>
              <div className="relative h-2 w-full overflow-hidden rounded-full bg-white/20 backdrop-blur-sm">
                <div className="h-full shadow-lg transition-all duration-1000" style={{ width: `${totalOrders > 0 ? (pendingOrders / totalOrders) * 100 : 0}%`, background: 'linear-gradient(to right, white, #FFFFCC, white)' }}></div>
              </div>

              <div className="absolute -bottom-10 -right-10 h-40 w-40 rounded-full blur-3xl transition-all" style={{ background: 'radial-gradient(circle, rgba(37,99,235,0.3), transparent)' }}></div>
            </div>
          </div>

          {/* Completed Orders - 3D Card */}
          <div className="group perspective-1000 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
            <div className="relative overflow-hidden rounded-3xl border border-white/50 p-6 shadow-2xl transition-all duration-500 hover:-translate-y-2" style={{ background: 'linear-gradient(to bottom right, #2563EB, #1D4ED8)' }}>
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent opacity-0 transition-opacity group-hover:opacity-100"></div>

              <div className="absolute right-4 top-4 h-2 w-2 animate-ping rounded-full bg-white/50"></div>
              <div className="absolute right-8 top-8 h-1.5 w-1.5 animate-ping rounded-full bg-white/30" style={{ animationDelay: '0.5s' }}></div>

              <div className="relative mb-4 flex items-center justify-between">
                <span className="text-sm font-bold uppercase tracking-widest text-white/90">Complétées</span>
                <div className="rounded-2xl bg-white/20 p-3 shadow-lg backdrop-blur-sm transition-all duration-500 group-hover:rotate-12 group-hover:scale-110">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2.5}
                    stroke="currentColor"
                    className="h-7 w-7 text-white drop-shadow-lg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                    />
                  </svg>
                </div>
              </div>
              <p className="relative mb-3 text-5xl font-black text-white drop-shadow-2xl">{animatedStats.completedOrders}</p>
              <div className="relative h-2 w-full overflow-hidden rounded-full bg-white/20 backdrop-blur-sm">
                <div className="h-full shadow-lg transition-all duration-1000" style={{ width: `${totalOrders > 0 ? (completedOrders / totalOrders) * 100 : 0}%`, background: 'linear-gradient(to right, white, #FFFFCC, white)' }}></div>
              </div>

              <div className="absolute -bottom-10 -right-10 h-40 w-40 rounded-full blur-3xl transition-all" style={{ background: 'radial-gradient(circle, rgba(37,99,235,0.3), transparent)' }}></div>
            </div>
          </div>

          {/* Total Spent - 3D Card */}
          <div className="group perspective-1000 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-400">
            <div className="relative overflow-hidden rounded-3xl border border-white/50 p-6 shadow-2xl transition-all duration-500 hover:-translate-y-2" style={{ background: 'linear-gradient(to bottom right, #2563EB, #1D4ED8)' }}>
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent opacity-0 transition-opacity group-hover:opacity-100"></div>

              <div className="absolute right-4 top-4 h-2 w-2 animate-ping rounded-full bg-white/50"></div>
              <div className="absolute right-8 top-8 h-1.5 w-1.5 animate-ping rounded-full bg-white/30" style={{ animationDelay: '0.5s' }}></div>

              <div className="relative mb-4 flex items-center justify-between">
                <span className="text-sm font-bold uppercase tracking-widest text-white/90">Total Dépensé</span>
                <div className="rounded-2xl bg-white/20 p-3 shadow-lg backdrop-blur-sm transition-all duration-500 group-hover:rotate-12 group-hover:scale-110">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2.5}
                    stroke="currentColor"
                    className="h-7 w-7 text-white drop-shadow-lg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M14.25 7.756a4.5 4.5 0 1 0 0 8.488M7.5 10.5h5.25m-5.25 3h5.25M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                    />
                  </svg>
                </div>
              </div>
              <p className="relative mb-2 text-3xl sm:text-4xl lg:text-5xl font-black text-white drop-shadow-2xl">{animatedStats.totalSpent.toFixed(2)} TND</p>
              <p className="relative text-xs sm:text-sm font-bold text-white/80">
                Moyenne: {totalOrders > 0 ? (totalSpent / totalOrders).toFixed(2) : "0.00"} TND / commande
              </p>

              <div className="absolute -bottom-10 -right-10 h-40 w-40 rounded-full blur-3xl transition-all" style={{ background: 'radial-gradient(circle, rgba(37,99,235,0.3), transparent)' }}></div>
            </div>
          </div>
        </div>

        {/* Monthly Chart - Glassmorphism */}
        <div className="mb-6 sm:mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-500 relative overflow-hidden rounded-2xl sm:rounded-3xl border border-white/30 bg-white/60 p-4 sm:p-6 lg:p-8 shadow-2xl backdrop-blur-xl">
          {/* Animated gradient background */}
          <div className="absolute inset-0 -z-10" style={{ background: 'linear-gradient(to bottom right, rgba(37,99,235,0.05), rgba(29,78,216,0.05), rgba(204,204,0,0.05))' }}></div>
          <div className="absolute -right-20 -top-20 h-60 w-60 animate-pulse rounded-full blur-3xl" style={{ background: 'radial-gradient(circle, rgba(37,99,235,0.2), transparent)' }}></div>

          <div className="relative mb-6 sm:mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-transparent bg-clip-text" style={{ backgroundImage: 'linear-gradient(to right, #2563EB, #1D4ED8, #1D4ED8)' }}>
                Activité des 6 derniers mois
              </h2>
              <p className="mt-1 sm:mt-2 text-sm sm:text-base font-medium" style={{ color: '#1D4ED8' }}>Évolution de vos commandes et dépenses</p>
            </div>
            <div className="hidden md:flex gap-2 lg:gap-3">
              <div className="flex items-center gap-2 rounded-full border px-3 lg:px-4 py-1.5 lg:py-2 backdrop-blur-sm" style={{ borderColor: '#2563EB', backgroundColor: '#2563EB20' }}>
                <div className="h-2.5 w-2.5 lg:h-3 lg:w-3 rounded-full shadow-lg" style={{ background: 'linear-gradient(to bottom right, #2563EB, #1D4ED8)' }}></div>
                <span className="text-xs lg:text-sm font-bold" style={{ color: '#1D4ED8' }}>Commandes</span>
              </div>
              <div className="flex items-center gap-2 rounded-full border px-3 lg:px-4 py-1.5 lg:py-2 backdrop-blur-sm" style={{ borderColor: '#2563EB', backgroundColor: '#2563EB20' }}>
                <div className="h-2.5 w-2.5 lg:h-3 lg:w-3 rounded-full shadow-lg" style={{ background: 'linear-gradient(to bottom right, #2563EB, #1D4ED8)' }}></div>
                <span className="text-xs lg:text-sm font-bold" style={{ color: '#1D4ED8' }}>Montant</span>
              </div>
            </div>
          </div>

          <div className="relative grid gap-6 sm:gap-8 lg:grid-cols-2">
            {/* Orders Chart - Enhanced - Yellow Theme */}
            <div className="relative overflow-hidden rounded-xl sm:rounded-2xl border-2 p-4 sm:p-6 backdrop-blur-sm animate-glow-pulse" style={{ borderColor: '#2563EB40', background: 'linear-gradient(to bottom right, rgba(37,99,235,0.05), rgba(255,255,255,0.5))' }}>
              <div className="absolute right-3 sm:right-4 top-3 sm:top-4 text-2xl sm:text-3xl lg:text-4xl opacity-10">📦</div>
              <h3 className="mb-4 sm:mb-6 text-xs sm:text-sm lg:text-base font-black uppercase tracking-wider" style={{ color: '#1D4ED8' }}>Nombre de commandes</h3>
              <div className="flex h-40 sm:h-48 lg:h-52 items-end justify-between gap-2 sm:gap-3">
                {monthlyData.map((data, index) => (
                  <div key={index} className="group flex flex-1 flex-col items-center gap-3">
                    <div className="relative w-full">
                      <div
                        className="w-full rounded-t-xl shadow-lg transition-all duration-500 hover:scale-105"
                        style={{
                          background: 'linear-gradient(to top, #2563EB, #1D4ED8, #1D4ED8)',
                          boxShadow: '0 10px 25px rgba(37,99,235,0.3)',
                          height: `${(data.orders / maxMonthlyOrders) * 180}px`,
                          minHeight: data.orders > 0 ? "24px" : "6px",
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 15px 35px rgba(37,99,235,0.5)'}
                        onMouseLeave={(e) => e.currentTarget.style.boxShadow = '0 10px 25px rgba(37,99,235,0.3)'}
                      >
                        {/* Shine effect */}
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent opacity-0 transition-opacity group-hover:opacity-100"></div>
                      </div>
                      <div className="absolute -top-10 left-1/2 -translate-x-1/2 rounded-xl border border-blue-300 bg-blue-600 px-3 py-1.5 text-xs font-black text-white opacity-0 shadow-2xl transition-all group-hover:opacity-100 group-hover:-translate-y-1">
                        {data.orders}
                      </div>
                    </div>
                    <span className="text-xs font-bold text-blue-600">{data.month}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Amount Chart - Enhanced */}
            <div className="relative overflow-hidden rounded-xl sm:rounded-2xl border border-yellow-200/50 bg-gradient-to-br from-yellow-50/50 to-white/50 p-4 sm:p-6 backdrop-blur-sm">
              <h3 className="mb-4 sm:mb-6 text-xs sm:text-sm lg:text-base font-black uppercase tracking-wider text-yellow-700">Montant dépensé (TND)</h3>
              <div className="flex h-40 sm:h-48 lg:h-52 items-end justify-between gap-2 sm:gap-3">
                {monthlyData.map((data, index) => (
                  <div key={index} className="group flex flex-1 flex-col items-center gap-3">
                    <div className="relative w-full">
                      <div
                        className="w-full rounded-t-xl bg-gradient-to-t from-yellow-600 via-yellow-500 to-yellow-400 shadow-lg transition-all duration-500 hover:shadow-yellow-500/50 hover:scale-105"
                        style={{
                          height: `${(data.amount / maxMonthlyAmount) * 180}px`,
                          minHeight: data.amount > 0 ? "24px" : "6px",
                        }}
                      >
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent opacity-0 transition-opacity group-hover:opacity-100"></div>
                      </div>
                      <div className="absolute -top-10 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-xl border border-yellow-300 bg-yellow-600 px-2 sm:px-3 py-1 sm:py-1.5 text-xs font-black text-white opacity-0 shadow-2xl transition-all group-hover:opacity-100 group-hover:-translate-y-1">
                        {data.amount.toFixed(2)} TND
                      </div>
                    </div>
                    <span className="text-xs font-bold text-yellow-600">{data.month}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mb-6 sm:mb-8 grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          <Link
            href="/products"
            className="group animate-in fade-in slide-in-from-left-4 duration-700 delay-600 flex items-center gap-3 sm:gap-4 overflow-hidden rounded-xl sm:rounded-2xl border-2 border-yellow-200 bg-gradient-to-br from-yellow-50 to-white p-4 sm:p-6 shadow-lg transition-all hover:scale-105 hover:border-yellow-400 hover:shadow-xl"
          >
            <div className="rounded-xl sm:rounded-2xl p-3 sm:p-4 shadow-md transition-transform group-hover:rotate-6 group-hover:scale-110" style={{ background: 'linear-gradient(135deg, #2563EB, #1D4ED8)' }}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                className="h-5 w-5 sm:h-6 sm:w-6 lg:h-7 lg:w-7 text-white"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M13.5 21v-7.5a.75.75 0 0 1 .75-.75h3a.75.75 0 0 1 .75.75V21m-4.5 0H2.36m11.14 0H18m0 0h3.64m-1.39 0V9.349M3.75 21V9.349m0 0a3.001 3.001 0 0 0 3.75-.615A2.993 2.993 0 0 0 9.75 9.75c.896 0 1.7-.393 2.25-1.016a2.993 2.993 0 0 0 2.25 1.016c.896 0 1.7-.393 2.25-1.015a3.001 3.001 0 0 0 3.75.614m-16.5 0a3.004 3.004 0 0 1-.621-4.72l1.189-1.19A1.5 1.5 0 0 1 3.129 3l1.48-.379a1.5 1.5 0 0 1 1.96 1.353l.155 1.552a1.5 1.5 0 0 0 1.5 1.36h.1c.836 0 1.598-.487 1.951-1.25a1.5 1.5 0 0 1 2.094-.654l1.423.79a1.5 1.5 0 0 0 1.984-.126l1.297-1.297a1.5 1.5 0 0 1 2.163.062l1.13 1.13A1.5 1.5 0 0 0 21.75 5.25v2.507c0 .88-.771 1.587-1.637 1.37l-1.555-.388a1.5 1.5 0 0 0-1.764 1.078l-.448 1.791a1.5 1.5 0 0 1-1.46 1.142H9.75Z"
                />
              </svg>
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-base sm:text-lg font-bold text-neutral-900 truncate">Voir les Produits</h3>
              <p className="text-xs sm:text-sm text-neutral-600 truncate">Découvrez notre catalogue</p>
            </div>
            <svg className="h-5 w-5 sm:h-6 sm:w-6 flex-shrink-0 text-yellow-600 transition-transform group-hover:translate-x-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>

          <Link
            href="/mes-commandes"
            className="group animate-in fade-in slide-in-from-left-4 duration-700 delay-700 flex items-center gap-4 overflow-hidden rounded-2xl border-2 p-6 shadow-lg transition-all hover:scale-105 hover:shadow-xl"
            style={{ borderColor: '#2563EB40', background: 'linear-gradient(to bottom right, rgba(37,99,235,0.05), white)' }}
            onMouseEnter={(e) => e.currentTarget.style.borderColor = '#2563EB'}
            onMouseLeave={(e) => e.currentTarget.style.borderColor = '#2563EB40'}
          >
            <div className="rounded-2xl p-4 shadow-md transition-transform group-hover:rotate-6 group-hover:scale-110" style={{ background: 'linear-gradient(135deg, #2563EB, #1D4ED8)' }}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                className="h-7 w-7 text-white"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M8.25 6.75h12M8.25 12h12m-12 5.25h12M3.75 6.75h.007v.008H3.75V6.75Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0ZM3.75 12h.007v.008H3.75V12Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm-.375 5.25h.007v.008H3.75v-.008Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z"
                />
              </svg>
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-bold text-neutral-900">Mes Commandes</h3>
              <p className="text-sm text-neutral-600">Suivez vos commandes</p>
            </div>
            <svg className="h-6 w-6 text-blue-600 transition-transform group-hover:translate-x-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>

          <Link
            href="/profile"
            className="group animate-in fade-in slide-in-from-left-4 duration-700 delay-800 flex items-center gap-4 overflow-hidden rounded-2xl border-2 p-6 shadow-lg transition-all hover:scale-105 hover:shadow-xl"
            style={{ borderColor: '#2563EB40', background: 'linear-gradient(to bottom right, rgba(37,99,235,0.05), white)' }}
            onMouseEnter={(e) => e.currentTarget.style.borderColor = '#2563EB'}
            onMouseLeave={(e) => e.currentTarget.style.borderColor = '#2563EB40'}
          >
            <div className="rounded-2xl p-4 shadow-md transition-transform group-hover:rotate-6 group-hover:scale-110" style={{ background: 'linear-gradient(135deg, #2563EB, #1D4ED8)' }}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                className="h-7 w-7 text-white"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
                />
              </svg>
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-bold text-neutral-900">Mon Profil</h3>
              <p className="text-sm text-neutral-600">Gérez vos informations</p>
            </div>
            <svg className="h-6 w-6 text-violet-600 transition-transform group-hover:translate-x-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>

        {/* Recent Orders */}
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 delay-900 rounded-xl sm:rounded-2xl border border-neutral-200 bg-white p-4 sm:p-6 shadow-lg">
          <div className="mb-4 sm:mb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-0">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-neutral-900">📦 Commandes Récentes</h2>
              <p className="mt-1 text-xs sm:text-sm text-neutral-600">Vos dernières commandes</p>
            </div>
            <Link
              href="/mes-commandes"
              className="group flex items-center gap-2 rounded-lg bg-yellow-500 px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-semibold text-white shadow-md transition-all hover:bg-yellow-600 hover:shadow-lg"
            >
              Voir tout
              <svg className="h-3 w-3 sm:h-4 sm:w-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>

          {orders.length === 0 ? (
            <div className="rounded-xl sm:rounded-2xl border-2 border-dashed border-neutral-300 bg-neutral-50 py-12 sm:py-16 px-4 text-center">
              <div className="mx-auto mb-3 sm:mb-4 flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-full bg-neutral-200">
                <svg className="h-8 w-8 sm:h-10 sm:w-10 text-neutral-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
              </div>
              <p className="mb-2 text-base sm:text-lg font-semibold text-neutral-700">Aucune commande pour le moment</p>
              <p className="mb-4 sm:mb-6 text-xs sm:text-sm text-neutral-600">Commencez vos achats dès maintenant !</p>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-lg bg-yellow-500 px-4 sm:px-6 py-2 sm:py-3 text-sm sm:text-base font-semibold text-white shadow-md transition-all hover:bg-yellow-600 hover:shadow-lg"
              >
                <svg className="h-4 w-4 sm:h-5 sm:w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.5 21v-7.5a.75.75 0 01.75-.75h3a.75.75 0 01.75.75V21m-4.5 0H2.36m11.14 0H18m0 0h3.64m-1.39 0V9.349M3.75 21V9.349m0 0a3.001 3.001 0 003.75-.615A2.993 2.993 0 009.75 9.75c.896 0 1.7-.393 2.25-1.016a2.993 2.993 0 002.25 1.016c.896 0 1.7-.393 2.25-1.015a3.001 3.001 0 003.75.614m-16.5 0a3.004 3.004 0 01-.621-4.72l1.189-1.19A1.5 1.5 0 013.129 3l1.48-.379a1.5 1.5 0 011.96 1.353l.155 1.552a1.5 1.5 0 001.5 1.36h.1c.836 0 1.598-.487 1.951-1.25a1.5 1.5 0 012.094-.654l1.423.79a1.5 1.5 0 001.984-.126l1.297-1.297a1.5 1.5 0 012.163.062l1.13 1.13A1.5 1.5 0 0021.75 5.25v2.507c0 .88-.771 1.587-1.637 1.37l-1.555-.388a1.5 1.5 0 00-1.764 1.078l-.448 1.791a1.5 1.5 0 01-1.46 1.142H9.75z" />
                </svg>
                Découvrir nos produits
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {orders.slice(0, 5).map((order, index) => (
                <div
                  key={order.id}
                  className="group flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4 rounded-xl border-2 border-neutral-200 bg-gradient-to-r from-neutral-50 to-white p-4 sm:p-5 transition-all hover:border-yellow-300 hover:shadow-md"
                  style={{ animationDelay: `${900 + index * 100}ms` }}
                >
                  <div className="flex items-center gap-3 sm:gap-4 w-full sm:w-auto">
                    <div className="flex h-10 w-10 sm:h-12 sm:w-12 flex-shrink-0 items-center justify-center rounded-xl text-white shadow-md" style={{ background: 'linear-gradient(to bottom right, #2563EB, #1D4ED8)' }}>
                      <svg className="h-5 w-5 sm:h-6 sm:w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                      </svg>
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-bold text-sm sm:text-base text-neutral-900 truncate">Commande #{order.id.slice(0, 8).toUpperCase()}</p>
                      <p className="text-xs sm:text-sm text-neutral-600 truncate">
                        📅 {new Date(order.createdAt).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" })}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 sm:gap-4 w-full sm:w-auto justify-between sm:justify-end">
                    <div className="text-left sm:text-right">
                      <p className="text-xl sm:text-2xl font-black text-neutral-900">{Number(order.subtotal).toFixed(2)} TND</p>
                      <span
                        className={`inline-block rounded-full px-3 sm:px-4 py-1 sm:py-1.5 text-xs font-bold shadow-sm ${
                          order.status === "PENDING"
                            ? "bg-yellow-100 text-yellow-700 ring-2 ring-yellow-300"
                            : order.status === "PAID"
                            ? "bg-yellow-100 text-yellow-700 ring-2 ring-yellow-300"
                            : order.status === "SHIPPED"
                            ? "bg-yellow-100 text-yellow-700 ring-2 ring-yellow-300"
                            : "bg-neutral-100 text-neutral-700 ring-2 ring-neutral-300"
                        }`}
                      >
                        {order.status === "PENDING"
                          ? "⏳ En attente"
                          : order.status === "PAID"
                          ? "💳 Payée"
                          : order.status === "SHIPPED"
                          ? "🚚 Expédiée"
                          : order.status}
                      </span>
                    </div>
                    <svg className="hidden sm:block h-5 w-5 sm:h-6 sm:w-6 flex-shrink-0 text-neutral-400 transition-all group-hover:translate-x-2 group-hover:text-yellow-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}


