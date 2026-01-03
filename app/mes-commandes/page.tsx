"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Image from "next/image";

interface Order {
  id: string;
  status: string;
  subtotal: number;
  paymentMethod: string;
  paymentProof: string | null;
  customerName: string;
  customerEmail: string;
  customerAddress: string;
  customerCity: string;
  customerZip: string;
  customerPhone: string;
  createdAt: string;
  items: Array<{
    id: string;
    quantity: number;
    unitPrice: number;
    product: {
      name: string;
      image: string | null;
    };
  }>;
}

export default function MesCommandesPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
  }, [status, router]);

  useEffect(() => {
    if (session?.user) {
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

  if (status === "loading" || loading) {
    return (
      <div className="min-h-screen bg-neutral-50 dark:bg-neutral-950">
        <Navbar />
        <div className="mx-auto max-w-7xl px-6 py-16">
          <div className="flex items-center justify-center">
            <div className="h-12 w-12 animate-spin rounded-full border-4 border-emerald-600 border-t-transparent"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!session) {
    return null;
  }

  const getStatusBadge = (status: string) => {
    const styles = {
      PENDING: { bg: 'linear-gradient(to right, #2563EB, #1D4ED8)', text: 'text-white shadow-lg' },
      PAID: { bg: 'linear-gradient(to right, #2563EB, #1D4ED8)', text: 'text-white shadow-lg' },
      SHIPPED: { bg: 'linear-gradient(to right, #2563EB, #1D4ED8)', text: 'text-white shadow-lg' },
      CANCELLED: { bg: 'linear-gradient(to right, #ef4444, #ec4899)', text: 'text-white shadow-lg' },
    };

    const labels = {
      PENDING: "En attente",
      PAID: "Payée",
      SHIPPED: "Expédiée",
      CANCELLED: "Annulée",
    };

    const style = styles[status as keyof typeof styles] || { bg: 'linear-gradient(to right, #6b7280, #4b5563)', text: 'text-white shadow-lg' };

    return (
      <span
        className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold ${style.text}`}
        style={{ background: style.bg }}
      >
        {labels[status as keyof typeof labels] || status}
      </span>
    );
  };

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-neutral-50 via-yellow-50/40 to-yellow-100/30 dark:from-neutral-950 dark:via-yellow-950/40 dark:to-yellow-900/30">
      {/* Animated Background Orbs - Yellow Theme */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-40 top-20 h-96 w-96 animate-pulse rounded-full blur-3xl" style={{ background: 'radial-gradient(circle, rgba(37,99,235,0.25), transparent)' }}></div>
        <div className="absolute -right-40 top-1/2 h-96 w-96 animate-pulse rounded-full blur-3xl" style={{ background: 'radial-gradient(circle, rgba(29,78,216,0.25), transparent)', animationDelay: '1.5s' }}></div>
        <div className="absolute bottom-20 left-1/3 h-96 w-96 animate-pulse rounded-full blur-3xl" style={{ background: 'radial-gradient(circle, rgba(204,204,0,0.25), transparent)', animationDelay: '3s' }}></div>

        {/* Floating Particles */}
        <div className="absolute top-32 left-32 h-4 w-4 rounded-full animate-float" style={{ background: '#2563EB', animationDelay: '0s' }}></div>
        <div className="absolute top-48 right-48 h-3 w-3 rounded-full animate-bounce-slow" style={{ background: '#1D4ED8', animationDelay: '1s' }}></div>
        <div className="absolute bottom-48 left-64 h-5 w-5 rounded-full animate-float" style={{ background: '#1D4ED8', animationDelay: '2s' }}></div>
      </div>

      <Navbar />
      <div className="relative mx-auto max-w-7xl px-6 py-12">
        {/* Header with Glassmorphism */}
        <div className="mb-10 overflow-hidden rounded-3xl border border-white/20 bg-white/60 p-8 shadow-2xl backdrop-blur-xl animate-glow-pulse">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl shadow-lg animate-rotate-3d" style={{ background: 'linear-gradient(to bottom right, #2563EB, #1D4ED8)' }}>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="h-8 w-8 text-white">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
              </svg>
            </div>
            <div>
              <h1 className="text-4xl font-black text-transparent bg-clip-text" style={{ backgroundImage: 'linear-gradient(to right, #2563EB, #1D4ED8, #1D4ED8)' }}>
                Mes Commandes
              </h1>
              <p className="mt-1 font-medium" style={{ color: '#1D4ED8' }}>Suivez l&apos;état de vos commandes en temps réel</p>
            </div>
          </div>
        </div>

        {orders.length === 0 ? (
          <div className="overflow-hidden rounded-3xl border border-white/20 bg-white/80 p-16 text-center shadow-2xl backdrop-blur-xl">
            <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-3xl shadow-lg" style={{ background: 'linear-gradient(to bottom right, #2563EB20, #1D4ED820)' }}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                className="h-12 w-12"
                style={{ color: '#1D4ED8' }}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z"
                />
              </svg>
            </div>
            <h2 className="mb-3 bg-gradient-to-r from-neutral-900 to-neutral-700 bg-clip-text text-3xl font-black text-transparent">
              Aucune commande
            </h2>
            <p className="mb-8 text-lg font-medium text-neutral-600">Vous n&apos;avez pas encore passé de commande</p>
            <a
              href="/products"
              className="group inline-flex items-center gap-3 rounded-2xl px-8 py-4 text-base font-bold text-white shadow-lg transition-all hover:scale-105 hover:shadow-xl"
              style={{ background: 'linear-gradient(135deg, #2563EB, #1D4ED8, #1D4ED8)', boxShadow: '0 20px 50px rgba(37,99,235,0.3)' }}
              onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 25px 60px rgba(37,99,235,0.5)'}
              onMouseLeave={(e) => e.currentTarget.style.boxShadow = '0 20px 50px rgba(37,99,235,0.3)'}
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="h-6 w-6 transition-transform group-hover:scale-110">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 21v-7.5a.75.75 0 0 1 .75-.75h3a.75.75 0 0 1 .75.75V21m-4.5 0H2.36m11.14 0H18m0 0h3.64m-1.39 0V9.349M3.75 21V9.349m0 0a3.001 3.001 0 0 0 3.75-.615A2.993 2.993 0 0 0 9.75 9.75c.896 0 1.7-.393 2.25-1.016a2.993 2.993 0 0 0 2.25 1.016c.896 0 1.7-.393 2.25-1.015a3.001 3.001 0 0 0 3.75.614m-16.5 0a3.004 3.004 0 0 1-.621-4.72l1.189-1.19A1.5 1.5 0 0 1 3.129 3h17.742a1.5 1.5 0 0 1 1.06.44l1.19 1.189a3 3 0 0 1-.621 4.72M6.75 18h3.75a.75.75 0 0 0 .75-.75V13.5a.75.75 0 0 0-.75-.75H6.75a.75.75 0 0 0-.75.75v3.75c0 .414.336.75.75.75Z" />
              </svg>
              🛍️ Découvrir nos produits
            </a>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => (
              <div
                key={order.id}
                className="group relative overflow-hidden rounded-3xl border-2 shadow-2xl backdrop-blur-xl transition-all hover:scale-[1.01] animate-glow-pulse"
                style={{ borderColor: '#2563EB40', background: 'rgba(255,255,255,0.95)' }}
              >
                {/* Gradient Glow Effect - Yellow */}
                <div className="absolute -inset-1 rounded-3xl opacity-0 blur-xl transition-opacity group-hover:opacity-20" style={{ background: 'linear-gradient(to right, #2563EB, #1D4ED8)' }}></div>

                {/* Order Header - Enhanced - Yellow Theme */}
                <div className="relative flex items-center justify-between border-b p-6 backdrop-blur-sm" style={{ borderColor: '#2563EB20', background: 'linear-gradient(to right, rgba(37,99,235,0.05), rgba(29,78,216,0.05))' }}>
                  <div className="flex items-center gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl shadow-lg" style={{ background: 'linear-gradient(135deg, #2563EB, #1D4ED8)' }}>
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="h-7 w-7 text-white">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-lg font-black text-neutral-900">
                        Commande #{order.id.slice(0, 8)}
                      </p>
                      <p className="mt-1 flex items-center gap-2 text-sm font-medium text-neutral-600">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="h-4 w-4">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5" />
                        </svg>
                        {new Date(order.createdAt).toLocaleDateString("fr-FR", {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    {getStatusBadge(order.status)}
                    <p className="mt-2 text-2xl font-black" style={{ color: '#2563EB' }}>
                      {Number(order.subtotal).toFixed(2)} TND
                    </p>
                  </div>
                </div>

                {/* Order Items - Enhanced */}
                <div className="relative p-6">
                  <div className="space-y-4">
                    {order.items.map((item) => (
                      <div key={item.id} className="flex items-center gap-5 rounded-2xl border-2 border-neutral-100 bg-gradient-to-r from-neutral-50 to-white p-4 transition-all hover:border-emerald-200 hover:shadow-md">
                        <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-xl bg-gradient-to-br from-neutral-100 to-neutral-200 shadow-lg">
                          {item.product.image ? (
                            <Image
                              src={item.product.image}
                              alt={item.product.name}
                              fill
                              className="object-cover"
                            />
                          ) : (
                            <div className="flex h-full w-full items-center justify-center" style={{ background: 'linear-gradient(135deg, rgba(37,99,235,0.1), rgba(29,78,216,0.1))', color: '#1D4ED8' }}>
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                strokeWidth={2}
                                stroke="currentColor"
                                className="h-8 w-8"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z"
                                />
                              </svg>
                            </div>
                          )}
                        </div>
                        <div className="flex-1">
                          <p className="text-lg font-bold text-neutral-900">{item.product.name}</p>
                          <p className="mt-1 flex items-center gap-2 text-sm font-semibold text-neutral-600">
                            <span className="rounded-full px-3 py-1" style={{ background: '#FFFDE0', color: '#666600' }}>
                              Quantité: {item.quantity}
                            </span>
                            <span className="text-neutral-400">×</span>
                            <span className="text-neutral-900">{Number(item.unitPrice).toFixed(2)} TND</span>
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-black" style={{ color: '#2563EB' }}>
                            {(Number(item.unitPrice) * item.quantity).toFixed(2)} TND
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <button
                    onClick={() => setSelectedOrder(selectedOrder?.id === order.id ? null : order)}
                    className="group/btn mt-6 flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold text-white shadow-lg transition-all hover:scale-105 hover:shadow-xl"
                    style={{ background: 'linear-gradient(135deg, #2563EB, #1D4ED8, #1D4ED8)', boxShadow: '0 10px 25px rgba(37,99,235,0.3)' }}
                    onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 15px 35px rgba(37,99,235,0.5)'}
                    onMouseLeave={(e) => e.currentTarget.style.boxShadow = '0 10px 25px rgba(37,99,235,0.3)'}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="h-5 w-5 transition-transform group-hover/btn:scale-110">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                    </svg>
                    {selectedOrder?.id === order.id ? "Masquer les détails" : "Voir les détails"}
                  </button>

                  {selectedOrder?.id === order.id && (
                    <div className="mt-6 animate-in slide-in-from-top-4 fade-in duration-500 overflow-hidden rounded-2xl border-2 p-6 shadow-lg" style={{ borderColor: '#2563EB40', background: 'linear-gradient(to bottom right, rgba(37,99,235,0.05), rgba(29,78,216,0.05))' }}>
                      {/* Delivery Information */}
                      <div className="mb-6">
                        <div className="mb-4 flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-xl shadow-lg" style={{ background: 'linear-gradient(135deg, #2563EB, #1D4ED8)' }}>
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="h-5 w-5 text-white">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
                            </svg>
                          </div>
                          <h3 className="text-xl font-black text-neutral-900">Informations de livraison</h3>
                        </div>
                        <div className="space-y-3 text-base font-medium text-neutral-700">
                          <div className="flex items-center gap-3 rounded-xl bg-white/80 p-4 shadow-sm">
                            <p className="font-bold text-neutral-900">{order.customerName}</p>
                          </div>
                          <div className="flex items-center gap-3 rounded-xl bg-white/80 p-4 shadow-sm">
                            <p className="text-neutral-900">{order.customerEmail}</p>
                          </div>
                          <div className="flex items-center gap-3 rounded-xl bg-white/80 p-4 shadow-sm">
                            <p className="text-neutral-900">{order.customerPhone}</p>
                          </div>
                          <div className="flex items-center gap-3 rounded-xl bg-white/80 p-4 shadow-sm">
                            <p className="text-neutral-900">{order.customerAddress}, {order.customerZip} {order.customerCity}</p>
                          </div>
                        </div>
                      </div>

                      {/* Payment Information */}
                      <div className="border-t-2 border-blue-200 pt-6">
                        <div className="mb-4 flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-yellow-400 to-yellow-600 shadow-lg">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="h-5 w-5 text-white">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 0 0 2.25-2.25V6.75A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25v10.5A2.25 2.25 0 0 0 4.5 19.5Z" />
                            </svg>
                          </div>
                          <h3 className="text-xl font-black text-neutral-900">Informations de paiement</h3>
                        </div>
                        <div className="space-y-3 text-base font-medium text-neutral-700">
                          <div className="flex items-center gap-3 rounded-xl bg-white/80 p-4 shadow-sm">
                            <p className="font-bold text-neutral-900">
                              Mode de paiement: {order.paymentMethod === "CASH_ON_DELIVERY" ? "Paiement à la livraison" : "Virement bancaire"}
                            </p>
                          </div>
                          {order.paymentMethod === "BANK_TRANSFER" && order.paymentProof && (
                            <div className="rounded-xl bg-white/80 p-4 shadow-sm">
                              <p className="mb-3 text-sm font-semibold text-neutral-700">Preuve de paiement:</p>
                              <div className="relative h-64 w-full overflow-hidden rounded-lg border-2 border-neutral-200">
                                <Image
                                  src={order.paymentProof}
                                  alt="Preuve de paiement"
                                  fill
                                  className="object-cover"
                                />
                              </div>
                            </div>
                          )}
                          {order.paymentMethod === "CASH_ON_DELIVERY" && (
                            <div className="rounded-xl bg-white/80 p-4 shadow-sm">
                              <p className="text-sm text-neutral-600">
                                Vous paierez en espèces lors de la réception de votre commande
                              </p>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}


