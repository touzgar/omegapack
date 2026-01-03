"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Navbar from "@/components/Navbar";
import Link from "next/link";
import Image from "next/image";

interface Order {
  id: string;
  status: string;
  subtotal: number;
  paymentMethod: string;
  paymentProof: string | null;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  customerAddress: string;
  customerCity: string;
  customerZip: string;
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

export default function OrderConfirmationPage() {
  const params = useParams();
  const orderId = params.orderId as string;
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (orderId) {
      fetch(`/api/orders/${orderId}`)
        .then((res) => res.json())
        .then((data) => {
          setOrder(data.order);
          setLoading(false);
        })
        .catch((error) => {
          console.error("Error fetching order:", error);
          setLoading(false);
        });
    }
  }, [orderId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-neutral-50">
        <Navbar />
        <div className="mx-auto max-w-7xl px-6 py-16">
          <div className="flex items-center justify-center">
            <div className="h-12 w-12 animate-spin rounded-full border-4 border-emerald-600 border-t-transparent"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen bg-neutral-50">
        <Navbar />
        <div className="mx-auto max-w-7xl px-6 py-16">
          <div className="text-center">
            <h1 className="mb-4 text-3xl font-bold text-neutral-900">Commande introuvable</h1>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-6 py-3 text-sm font-medium text-white shadow-sm hover:bg-emerald-700"
            >
              Retour aux produits
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-50">
      <Navbar />
      <div className="mx-auto max-w-3xl px-6 py-16">
        {/* Success Message */}
        <div className="mb-8 text-center">
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="h-10 w-10 text-emerald-600"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
              />
            </svg>
          </div>
          <h1 className="mb-2 text-3xl font-bold text-neutral-900">Commande confirmée !</h1>
          <p className="text-neutral-600">
            Merci pour votre commande. Nous vous enverrons un email de confirmation à{" "}
            <span className="font-medium">{order.customerEmail}</span>
          </p>
        </div>

        {/* Order Details */}
        <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
          <div className="mb-6 border-b border-neutral-200 pb-4">
            <h2 className="text-xl font-bold text-neutral-900">Détails de la commande</h2>
            <p className="text-sm text-neutral-600">
              Commande #{order.id.slice(0, 8)} • {new Date(order.createdAt).toLocaleDateString("fr-FR")}
            </p>
          </div>

          {/* Items */}
          <div className="mb-6 space-y-3">
            <h3 className="font-semibold text-neutral-900">Articles</h3>
            {order.items.map((item) => (
              <div key={item.id} className="flex justify-between text-sm">
                <span className="text-neutral-600">
                  {item.product.name} × {item.quantity}
                </span>
                <span className="font-medium text-neutral-900">
                  {(Number(item.unitPrice) * item.quantity).toFixed(2)} TND
                </span>
              </div>
            ))}
          </div>

          {/* Delivery Address */}
          <div className="mb-6 border-t border-neutral-200 pt-4">
            <h3 className="mb-2 font-semibold text-neutral-900">Adresse de livraison</h3>
            <div className="text-sm text-neutral-600">
              <p className="font-medium text-neutral-900">{order.customerName}</p>
              <p>{order.customerAddress}</p>
              <p>
                {order.customerZip} {order.customerCity}
              </p>
              <p className="mt-2">{order.customerPhone}</p>
            </div>
          </div>

          {/* Payment Information */}
          <div className="mb-6 border-t border-neutral-200 pt-4">
            <h3 className="mb-2 font-semibold text-neutral-900">Informations de paiement</h3>
            <div className="text-sm text-neutral-600">
              <p className="font-medium text-neutral-900">
                Mode de paiement: {order.paymentMethod === "CASH_ON_DELIVERY" ? "Paiement à la livraison" : "Virement bancaire"}
              </p>
              {order.paymentMethod === "BANK_TRANSFER" && order.paymentProof && (
                <div className="mt-3">
                  <p className="mb-2 text-xs font-semibold text-neutral-700">Preuve de paiement:</p>
                  <div className="relative h-48 w-full overflow-hidden rounded-lg border-2 border-neutral-200">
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
                <p className="mt-1 text-xs text-neutral-500">
                  Vous paierez en espèces lors de la réception de votre commande
                </p>
              )}
            </div>
          </div>

          {/* Total */}
          <div className="border-t border-neutral-200 pt-4">
            <div className="flex justify-between">
              <span className="text-lg font-bold text-neutral-900">Total</span>
              <span className="text-lg font-bold text-neutral-900">
                {Number(order.subtotal).toFixed(2)} TND
              </span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/mes-commandes"
            className="flex items-center justify-center gap-2 rounded-full border border-neutral-300 bg-white px-6 py-3 text-sm font-medium text-neutral-900 hover:bg-neutral-50"
          >
            Voir mes commandes
          </Link>
          <Link
            href="/products"
            className="flex items-center justify-center gap-2 rounded-full bg-emerald-600 px-6 py-3 text-sm font-medium text-white shadow-sm hover:bg-emerald-700"
          >
            Continuer mes achats
          </Link>
        </div>
      </div>
    </div>
  );
}

