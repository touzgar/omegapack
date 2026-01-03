"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

interface OrderItem {
  id: string;
  quantity: number;
  unitPrice: number;
  product: {
    name: string;
    image: string | null;
  };
}

interface Order {
  id: string;
  status: string;
  subtotal: number;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  customerAddress: string;
  customerCity: string;
  customerZip: string;
  createdAt: string;
  items: OrderItem[];
}

// Action Dropdown Component
function ActionDropdown({
  orderId,
  onClose,
  onViewDetails,
  onUpdateStatus,
}: {
  orderId: string;
  onClose: () => void;
  onViewDetails: () => void;
  onUpdateStatus: (status: string) => void;
}) {
  const [position, setPosition] = useState({ top: 0, left: 0 });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);

    const updatePosition = () => {
      const button = document.getElementById(`action-btn-${orderId}`);
      if (button) {
        const rect = button.getBoundingClientRect();
        setPosition({
          top: rect.bottom + 4,
          left: rect.right - 192, // 192px = w-48 (dropdown width)
        });
      }
    };

    updatePosition();

    // Update position on scroll
    window.addEventListener('scroll', updatePosition, true);
    window.addEventListener('resize', updatePosition);

    return () => {
      window.removeEventListener('scroll', updatePosition, true);
      window.removeEventListener('resize', updatePosition);
    };
  }, [orderId]);

  if (!mounted) return null;

  const dropdownContent = (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-40"
        onClick={onClose}
      />

      {/* Dropdown menu - fixed positioning */}
      <div
        className="fixed z-50 w-48 rounded-lg border border-neutral-200 bg-white shadow-xl"
        style={{
          top: `${position.top}px`,
          left: `${position.left}px`,
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="py-1">
          <button
            onClick={() => {
              onViewDetails();
              onClose();
            }}
            className="flex w-full items-center gap-3 px-4 py-2.5 text-sm font-medium text-neutral-700 transition-colors hover:bg-blue-50 hover:text-blue-600"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
            Voir détails
          </button>

          <div className="my-1 h-px bg-neutral-200" />

          <button
            onClick={() => {
              onUpdateStatus('PENDING');
              onClose();
            }}
            className="flex w-full items-center gap-3 px-4 py-2.5 text-sm font-medium text-neutral-700 transition-colors hover:bg-amber-50 hover:text-amber-600"
          >
            <div className="flex h-5 w-5 items-center justify-center rounded-full bg-amber-100 text-xs">⏳</div>
            En attente
          </button>
          <button
            onClick={() => {
              onUpdateStatus('PAID');
              onClose();
            }}
            className="flex w-full items-center gap-3 px-4 py-2.5 text-sm font-medium text-neutral-700 transition-colors hover:bg-blue-50 hover:text-blue-600"
          >
            <div className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-100 text-xs">✓</div>
            Confirmée
          </button>
          <button
            onClick={() => {
              onUpdateStatus('SHIPPED');
              onClose();
            }}
            className="flex w-full items-center gap-3 px-4 py-2.5 text-sm font-medium text-neutral-700 transition-colors hover:bg-emerald-50 hover:text-emerald-600"
          >
            <div className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-100 text-xs">📦</div>
            Livrée
          </button>
          <button
            onClick={() => {
              onUpdateStatus('CANCELLED');
              onClose();
            }}
            className="flex w-full items-center gap-3 px-4 py-2.5 text-sm font-medium text-neutral-700 transition-colors hover:bg-red-50 hover:text-red-600"
          >
            <div className="flex h-5 w-5 items-center justify-center rounded-full bg-red-100 text-xs">✕</div>
            Annulée
          </button>
        </div>
      </div>
    </>
  );

  return createPortal(dropdownContent, document.body);
}

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState<string | null>(null);
  const [actionMenuOpen, setActionMenuOpen] = useState<string | null>(null);

  useEffect(() => {
    fetchOrders();
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = () => {
      if (actionMenuOpen) {
        setActionMenuOpen(null);
      }
    };

    if (actionMenuOpen) {
      document.addEventListener('click', handleClickOutside);
    }

    return () => {
      document.removeEventListener('click', handleClickOutside);
    };
  }, [actionMenuOpen]);

  const fetchOrders = async () => {
    try {
      const response = await fetch("/api/admin/orders");
      const data = await response.json();
      setOrders(data.orders || []);
    } catch (error) {
      console.error("Error fetching orders:", error);
    } finally {
      setLoading(false);
    }
  };

  const updateOrderStatus = async (orderId: string, newStatus: string) => {
    try {
      const response = await fetch(`/api/admin/orders/${orderId}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status: newStatus }),
      });

      if (response.ok) {
        fetchOrders();
        setActionMenuOpen(null);
      }
    } catch (error) {
      console.error("Error updating order status:", error);
    }
  };

  // Statistics
  const total = orders.length;
  const pending = orders.filter(o => o.status === 'PENDING').length;
  const paid = orders.filter(o => o.status === 'PAID').length;
  const shipped = orders.filter(o => o.status === 'SHIPPED').length;
  const totalRevenue = orders.filter(o => o.status === 'PAID' || o.status === 'SHIPPED').reduce((sum, o) => sum + Number(o.subtotal), 0);
  const avgOrderValue = total > 0 ? orders.reduce((sum, o) => sum + Number(o.subtotal), 0) / total : 0;

  if (loading) {
    return (
      <div className="flex items-center justify-center py-16">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-emerald-600 border-t-transparent"></div>
      </div>
    );
  }

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900">Commandes</h1>
        <p className="mt-1 text-xs sm:text-sm text-neutral-600">Gérer toutes les commandes ({total} commandes)</p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Commandes"
          value={total}
          subtitle={`${pending} en attente`}
          icon=""
          gradient="from-yellow-400 to-yellow-600"
        />
        <StatCard
          title="Payées"
          value={paid}
          subtitle={`${Math.round((paid / (total || 1)) * 100)}% conversion`}
          icon=""
          gradient="from-yellow-400 to-yellow-600"
        />
        <StatCard
          title="Expédiées"
          value={shipped}
          subtitle={`${pending} en attente`}
          icon=""
          gradient="from-yellow-400 to-yellow-600"
        />
        <StatCard
          title="Revenu"
          value={`${totalRevenue.toFixed(2)} TND`}
          subtitle={`Moy: ${avgOrderValue.toFixed(2)} TND`}
          icon=""
          gradient="from-yellow-400 to-yellow-600"
        />
      </div>

      {/* Orders table */}
      <div className="rounded-lg sm:rounded-xl border border-neutral-200 bg-white shadow-sm">
        <div className="relative overflow-x-auto">
          <table className="min-w-full divide-y divide-neutral-200">
            <thead className="bg-neutral-50">
              <tr>
                <th className="px-3 sm:px-6 py-2 sm:py-3 text-left text-xs font-medium uppercase tracking-wider text-neutral-500">
                  Commande
                </th>
                <th className="px-3 sm:px-6 py-2 sm:py-3 text-left text-xs font-medium uppercase tracking-wider text-neutral-500">
                  Client
                </th>
                <th className="px-3 sm:px-6 py-2 sm:py-3 text-left text-xs font-medium uppercase tracking-wider text-neutral-500 hidden md:table-cell">
                  Articles
                </th>
                <th className="px-3 sm:px-6 py-2 sm:py-3 text-left text-xs font-medium uppercase tracking-wider text-neutral-500">
                  Total
                </th>
                <th className="px-3 sm:px-6 py-2 sm:py-3 text-left text-xs font-medium uppercase tracking-wider text-neutral-500">
                  Statut
                </th>
                <th className="px-3 sm:px-6 py-2 sm:py-3 text-left text-xs font-medium uppercase tracking-wider text-neutral-500 hidden lg:table-cell">
                  Date
                </th>
                <th className="px-3 sm:px-6 py-2 sm:py-3 text-left text-xs font-medium uppercase tracking-wider text-neutral-500">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200 bg-white">
              {orders.map((order) => (
                <tr key={order.id} className="hover:bg-neutral-50">
                  <td className="whitespace-nowrap px-3 sm:px-6 py-3 sm:py-4">
                    <div className="text-xs sm:text-sm font-medium text-neutral-900">
                      {order.id.slice(0, 8).toUpperCase()}
                    </div>
                  </td>
                  <td className="px-3 sm:px-6 py-3 sm:py-4">
                    <div className="text-xs sm:text-sm font-medium text-neutral-900 max-w-[120px] sm:max-w-none truncate">{order.customerName}</div>
                    <div className="text-xs sm:text-sm text-neutral-500 max-w-[120px] sm:max-w-none truncate">{order.customerEmail}</div>
                  </td>
                  <td className="px-3 sm:px-6 py-3 sm:py-4 hidden md:table-cell">
                    <div className="text-xs sm:text-sm text-neutral-900">
                      {order.items.length} article{order.items.length > 1 ? 's' : ''}
                    </div>
                    <div className="text-xs sm:text-sm text-neutral-500 truncate max-w-[150px]">
                      {order.items[0]?.product.name}
                      {order.items.length > 1 && ` +${order.items.length - 1}`}
                    </div>
                  </td>
                  <td className="px-3 sm:px-6 py-3 sm:py-4">
                    <div className="text-xs sm:text-sm font-semibold text-neutral-900 whitespace-nowrap">
                      {Number(order.subtotal).toFixed(2)} TND
                    </div>
                    <div className="text-xs text-neutral-500 hidden sm:block">Livraison: 0.00 TND</div>
                  </td>
                  <td className="px-3 sm:px-6 py-3 sm:py-4">
                    <StatusBadge status={order.status} />
                  </td>
                  <td className="whitespace-nowrap px-3 sm:px-6 py-3 sm:py-4 text-xs sm:text-sm text-neutral-500 hidden lg:table-cell">
                    {new Date(order.createdAt).toLocaleDateString('fr-FR', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </td>
                  <td className="whitespace-nowrap px-3 sm:px-6 py-3 sm:py-4">
                    <div className="relative flex justify-end">
                      <button
                        id={`action-btn-${order.id}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          setActionMenuOpen(actionMenuOpen === order.id ? null : order.id);
                        }}
                        className="inline-flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-600 shadow-sm transition-colors hover:bg-neutral-50 hover:text-neutral-900"
                      >
                        <svg className="h-3.5 w-3.5 sm:h-4 sm:w-4" viewBox="0 0 20 20" fill="currentColor">
                          <circle cx="10" cy="4" r="1.4" />
                          <circle cx="10" cy="10" r="1.4" />
                          <circle cx="10" cy="16" r="1.4" />
                        </svg>
                      </button>

                      {actionMenuOpen === order.id && (
                        <ActionDropdown
                          orderId={order.id}
                          onClose={() => setActionMenuOpen(null)}
                          onViewDetails={() => setSelectedOrder(order.id)}
                          onUpdateStatus={(status) => updateOrderStatus(order.id, status)}
                        />
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Order Details Modal */}
      {selectedOrder && (
        <OrderDetailsModal
          orderId={selectedOrder}
          onClose={() => setSelectedOrder(null)}
          orders={orders}
        />
      )}
    </div>
  );
}




function StatCard({ title, value, subtitle, icon, gradient }: { title: string; value: string | number; subtitle?: string; icon: string; gradient: string }) {
  return (
    <div className="group relative overflow-hidden rounded-xl sm:rounded-2xl border border-neutral-200/60 bg-white p-4 sm:p-6 shadow-lg transition-all hover:shadow-xl">
      <div className={`absolute -right-6 -top-6 h-20 w-20 sm:h-24 sm:w-24 rounded-full bg-gradient-to-br ${gradient} opacity-10 blur-2xl transition-all group-hover:opacity-20`} />
      <div className="relative">
        <div className="flex items-start justify-between">
          <div className="min-w-0 flex-1">
            <div className="text-xs font-semibold uppercase tracking-wide text-neutral-500 truncate">{title}</div>
            <div className="mt-1 sm:mt-2 text-2xl sm:text-3xl font-bold text-neutral-900 truncate">{value}</div>
            {subtitle && <div className="mt-1 text-xs text-neutral-600 truncate">{subtitle}</div>}
          </div>
          <div className="text-2xl sm:text-3xl flex-shrink-0 ml-2">{icon}</div>
        </div>
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, { bg: string; text: string; label: string }> = {
    PENDING: { bg: "bg-yellow-100", text: "text-yellow-700", label: "En attente" },
    PAID: { bg: "bg-yellow-100", text: "text-yellow-700", label: "Confirmée" },
    SHIPPED: { bg: "bg-yellow-100", text: "text-yellow-700", label: "Livrée" },
    CANCELLED: { bg: "bg-red-100", text: "text-red-700", label: "Annulée" },
  };

  const style = styles[status] || { bg: "bg-neutral-100", text: "text-neutral-700", label: status };

  return (
    <span className={`inline-flex items-center rounded-full px-2 sm:px-3 py-0.5 sm:py-1 text-xs font-medium ${style.bg} ${style.text} whitespace-nowrap`}>
      {style.label}
    </span>
  );
}

function OrderDetailsModal({ orderId, onClose, orders }: { orderId: string; onClose: () => void; orders: Order[] }) {
  const order = orders.find(o => o.id === orderId);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!order || !mounted) return null;

  const modalContent = (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm" onClick={onClose}>
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-hidden rounded-2xl bg-white shadow-2xl animate-in fade-in zoom-in duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b-2 border-neutral-200 bg-gradient-to-r from-emerald-50 to-teal-50 px-6 py-5">
          <div>
            <h2 className="text-2xl font-bold text-neutral-900">Commande #{order.id.slice(0, 8).toUpperCase()}</h2>
            <p className="mt-1 text-sm font-medium text-neutral-600">
              📅 {new Date(order.createdAt).toLocaleDateString('fr-FR', {
                day: 'numeric',
                month: 'long',
                year: 'numeric',
              })}
            </p>
          </div>
          <button
            onClick={onClose}
            className="rounded-full p-2 text-neutral-500 transition-all hover:bg-white hover:text-neutral-900 hover:shadow-md"
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="overflow-y-auto max-h-[calc(90vh-140px)] p-6 space-y-5">
          {/* Status and Total */}
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-lg border border-neutral-200 bg-neutral-50 p-4">
              <p className="text-xs font-medium text-neutral-500 uppercase">Statut</p>
              <div className="mt-2">
                <StatusBadge status={order.status} />
              </div>
            </div>
            <div className="rounded-lg border border-neutral-200 bg-neutral-50 p-4">
              <p className="text-xs font-medium text-neutral-500 uppercase">Total</p>
              <p className="mt-2 text-2xl font-bold text-neutral-900">{Number(order.subtotal).toFixed(2)} TND</p>
            </div>
          </div>

          {/* Customer Info */}
          <div className="rounded-lg border border-neutral-200 bg-white p-4">
            <h3 className="mb-3 text-sm font-semibold text-neutral-900">Informations client</h3>
            <div className="space-y-2.5 text-sm">
              <div className="flex items-center gap-2">
                <svg className="h-4 w-4 text-neutral-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                <span className="text-neutral-900">{order.customerName}</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="h-4 w-4 text-neutral-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span className="text-neutral-900">{order.customerEmail}</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="h-4 w-4 text-neutral-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span className="text-neutral-900">{order.customerPhone}</span>
              </div>
              <div className="flex items-start gap-2">
                <svg className="mt-0.5 h-4 w-4 text-neutral-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span className="text-neutral-900">{order.customerAddress}, {order.customerZip} {order.customerCity}</span>
              </div>
            </div>
          </div>

          {/* Order Items */}
          <div className="rounded-lg border border-neutral-200 bg-white p-4">
            <h3 className="mb-3 text-sm font-semibold text-neutral-900">
              Articles ({order.items.length})
            </h3>
            <div className="space-y-2">
              {order.items.map((item) => (
                <div key={item.id} className="flex items-center justify-between rounded-md bg-neutral-50 p-3">
                  <div>
                    <p className="text-sm font-medium text-neutral-900">{item.product.name}</p>
                    <p className="text-xs text-neutral-500">
                      {item.quantity} × {Number(item.unitPrice).toFixed(2)} TND
                    </p>
                  </div>
                  <p className="text-sm font-semibold text-neutral-900">
                    {(Number(item.unitPrice) * item.quantity).toFixed(2)} TND
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Total */}
          <div className="rounded-lg bg-neutral-900 p-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-white">Total</span>
              <span className="text-xl font-bold text-white">{Number(order.subtotal).toFixed(2)} TND</span>
            </div>
          </div>

          {/* Close Button */}
          <div className="flex justify-center pt-2">
            <button
              onClick={onClose}
              className="inline-flex items-center gap-2 rounded-lg bg-neutral-900 px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-neutral-800 hover:shadow-lg"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
              Fermer
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
}

