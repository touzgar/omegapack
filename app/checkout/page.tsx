"use client";

import { useState, useEffect } from "react";
import { useCart } from "@/contexts/CartContext";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Link from "next/link";
import { UploadButton } from '@uploadthing/react';
import type { OurFileRouter } from '@/app/api/uploadthing/core';
import Image from 'next/image';

export default function CheckoutPage() {
  const { cart, totalPrice, clearCart } = useCart();
  const { data: session, status } = useSession();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<"CASH_ON_DELIVERY" | "BANK_TRANSFER">("CASH_ON_DELIVERY");
  const [paymentProofUrl, setPaymentProofUrl] = useState("");
  const [formData, setFormData] = useState({
    customerName: session?.user?.name || "",
    customerEmail: session?.user?.email || "",
    customerPhone: "",
    customerAddress: "",
    customerCity: "",
    customerZip: "",
    notes: "",
  });

  // Redirect to login if not authenticated
  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/auth/signin?callbackUrl=/checkout");
    }
  }, [status, router]);

  // Show loading while checking authentication
  if (status === "loading") {
    return (
      <>
        <Navbar />
        <div className="flex min-h-screen items-center justify-center bg-neutral-50 dark:bg-neutral-900">
          <div className="text-center">
            <div className="mb-4 inline-block h-12 w-12 animate-spin rounded-full border-4 border-t-transparent" style={{ borderColor: '#2563EB transparent transparent transparent' }}></div>
            <p style={{ color: '#1D4ED8' }}>Vérification de votre session...</p>
          </div>
        </div>
      </>
    );
  }

  // Don't render checkout if not authenticated
  if (!session) {
    return null;
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          paymentMethod,
          paymentProof: paymentProofUrl || undefined,
          items: cart.map((item) => ({
            productId: item.id,
            quantity: item.quantity,
            unitPrice: item.price,
          })),
          subtotal: totalPrice,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        clearCart();
        router.push(`/order-confirmation/${data.orderId}`);
      } else {
        alert(data.error || "Erreur lors de la création de la commande");
        setLoading(false);
      }
    } catch (error) {
      console.error("Error creating order:", error);
      alert("Erreur lors de la création de la commande");
      setLoading(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-neutral-50 dark:bg-neutral-950">
        <Navbar />
        <div className="mx-auto max-w-7xl px-6 py-16">
          <div className="text-center">
            <h1 className="mb-4 text-3xl font-bold text-neutral-900">Votre panier est vide</h1>
            <p className="mb-8 text-neutral-600">
              Ajoutez des produits à votre panier avant de passer commande
            </p>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 rounded-full bg-yellow-500 px-6 py-3 text-sm font-medium text-white shadow-sm hover:bg-yellow-600"
            >
              Voir nos produits
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-950">
      <Navbar />
      <div className="mx-auto max-w-7xl px-6 py-8">
        <h1 className="mb-8 text-3xl font-bold text-neutral-900">Finaliser la commande</h1>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Checkout Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
              <h2 className="mb-6 text-xl font-bold text-neutral-900">Informations de livraison</h2>

              <div className="space-y-4">
                {/* Name */}
                <div>
                  <label htmlFor="customerName" className="mb-1 block text-sm font-medium text-neutral-700">
                    Nom complet *
                  </label>
                  <input
                    type="text"
                    id="customerName"
                    name="customerName"
                    value={formData.customerName}
                    onChange={handleChange}
                    required
                    className="w-full rounded-lg border border-neutral-300 px-4 py-2 focus:border-yellow-500 focus:outline-none focus:ring-2 focus:ring-yellow-500/20 dark:bg-neutral-800 dark:text-neutral-100"
                  />
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="customerEmail" className="mb-1 block text-sm font-medium text-neutral-700">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="customerEmail"
                    name="customerEmail"
                    value={formData.customerEmail}
                    onChange={handleChange}
                    required
                    className="w-full rounded-lg border border-neutral-300 px-4 py-2 focus:border-yellow-500 focus:outline-none focus:ring-2 focus:ring-yellow-500/20 dark:bg-neutral-800 dark:text-neutral-100"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label htmlFor="customerPhone" className="mb-1 block text-sm font-medium text-neutral-700">
                    Téléphone *
                  </label>
                  <input
                    type="tel"
                    id="customerPhone"
                    name="customerPhone"
                    value={formData.customerPhone}
                    onChange={handleChange}
                    required
                    className="w-full rounded-lg border border-neutral-300 px-4 py-2 focus:border-yellow-500 focus:outline-none focus:ring-2 focus:ring-yellow-500/20 dark:bg-neutral-800 dark:text-neutral-100"
                  />
                </div>

                {/* Address */}
                <div>
                  <label htmlFor="customerAddress" className="mb-1 block text-sm font-medium text-neutral-700">
                    Adresse *
                  </label>
                  <input
                    type="text"
                    id="customerAddress"
                    name="customerAddress"
                    value={formData.customerAddress}
                    onChange={handleChange}
                    required
                    className="w-full rounded-lg border border-neutral-300 px-4 py-2 focus:border-yellow-500 focus:outline-none focus:ring-2 focus:ring-yellow-500/20 dark:bg-neutral-800 dark:text-neutral-100"
                  />
                </div>

                {/* City and Zip */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="customerCity" className="mb-1 block text-sm font-medium text-neutral-700">
                      Ville *
                    </label>
                    <input
                      type="text"
                      id="customerCity"
                      name="customerCity"
                      value={formData.customerCity}
                      onChange={handleChange}
                      required
                      className="w-full rounded-lg border border-neutral-300 px-4 py-2 focus:border-yellow-500 focus:outline-none focus:ring-2 focus:ring-yellow-500/20 dark:bg-neutral-800 dark:text-neutral-100"
                    />
                  </div>
                  <div>
                    <label htmlFor="customerZip" className="mb-1 block text-sm font-medium text-neutral-700">
                      Code Postal *
                    </label>
                    <input
                      type="text"
                      id="customerZip"
                      name="customerZip"
                      value={formData.customerZip}
                      onChange={handleChange}
                      required
                      className="w-full rounded-lg border border-neutral-300 px-4 py-2 focus:border-yellow-500 focus:outline-none focus:ring-2 focus:ring-yellow-500/20 dark:bg-neutral-800 dark:text-neutral-100"
                    />
                  </div>
                </div>

                {/* Payment Method */}
                <div>
                  <label className="mb-3 block text-sm font-medium text-neutral-700">
                    Mode de paiement *
                  </label>
                  <div className="space-y-3">
                    {/* Cash on Delivery */}
                    <div
                      onClick={() => setPaymentMethod("CASH_ON_DELIVERY")}
                      className={`group relative cursor-pointer rounded-xl border-2 p-4 transition-all ${
                        paymentMethod === "CASH_ON_DELIVERY"
                          ? "border-yellow-500 bg-yellow-50"
                          : "border-neutral-200 bg-white hover:border-yellow-300"
                      }`}
                    >
                      <div className="flex items-start gap-4">
                        <div className="flex-shrink-0">
                          <div
                            className={`flex h-6 w-6 items-center justify-center rounded-full border-2 transition-all ${
                              paymentMethod === "CASH_ON_DELIVERY"
                                ? "border-yellow-500 bg-yellow-500"
                                : "border-neutral-300 bg-white"
                            }`}
                          >
                            {paymentMethod === "CASH_ON_DELIVERY" && (
                              <svg className="h-4 w-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                                <path
                                  fillRule="evenodd"
                                  d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                  clipRule="evenodd"
                                />
                              </svg>
                            )}
                          </div>
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <h3 className="font-bold text-neutral-900">Paiement à la livraison</h3>
                          </div>
                          <p className="mt-1 text-sm text-neutral-600">
                            Payez en espèces lors de la réception de votre commande
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Bank Transfer */}
                    <div
                      onClick={() => setPaymentMethod("BANK_TRANSFER")}
                      className="group relative cursor-pointer rounded-xl border-2 p-4 transition-all"
                      style={paymentMethod === "BANK_TRANSFER" ? { borderColor: '#2563EB', backgroundColor: '#2563EB10' } : { borderColor: '#e5e5e5', backgroundColor: 'white' }}
                    >
                      <div className="flex items-start gap-4">
                        <div className="flex-shrink-0">
                          <div
                            className="flex h-6 w-6 items-center justify-center rounded-full border-2 transition-all"
                            style={paymentMethod === "BANK_TRANSFER" ? { borderColor: '#2563EB', backgroundColor: '#2563EB' } : { borderColor: '#d4d4d4', backgroundColor: 'white' }}
                          >
                            {paymentMethod === "BANK_TRANSFER" && (
                              <svg className="h-4 w-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                                <path
                                  fillRule="evenodd"
                                  d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                  clipRule="evenodd"
                                />
                              </svg>
                            )}
                          </div>
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <h3 className="font-bold text-neutral-900">Virement bancaire</h3>
                          </div>
                          <p className="mt-1 text-sm text-neutral-600">
                            Effectuez un virement bancaire (coordonnées envoyées par email)
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Payment Proof Upload - Only for Bank Transfer */}
                {paymentMethod === "BANK_TRANSFER" && (
                  <div className="rounded-xl border-2 border-blue-200 bg-blue-50 p-4">
                    <label className="mb-3 block text-sm font-semibold text-neutral-900">
                      Preuve de paiement (obligatoire pour virement bancaire)
                    </label>
                    <p className="mb-3 text-xs text-neutral-600">
                      Veuillez télécharger une capture d&apos;écran ou photo de votre virement bancaire
                    </p>

                    {paymentProofUrl ? (
                      <div className="space-y-3">
                        <div className="relative h-48 w-full overflow-hidden rounded-lg border-2 border-blue-300">
                          <Image
                            src={paymentProofUrl}
                            alt="Preuve de paiement"
                            fill
                            className="object-cover"
                          />
                        </div>
                        <button
                          type="button"
                          onClick={() => setPaymentProofUrl("")}
                          className="w-full rounded-lg border border-red-300 bg-red-50 px-4 py-2 text-sm font-medium text-red-700 hover:bg-red-100"
                        >
                          Supprimer l&apos;image
                        </button>
                      </div>
                    ) : (
                      <UploadButton<OurFileRouter, "imageUploader">
                        endpoint="imageUploader"
                        onClientUploadComplete={(res) => {
                          if (res?.[0]?.url) {
                            setPaymentProofUrl(res[0].url);
                          }
                        }}
                        onUploadError={(error: Error) => {
                          alert(`Erreur de téléchargement: ${error.message}`);
                        }}
                        appearance={{
                          button: "ut-ready:bg-blue-500 ut-uploading:cursor-not-allowed rounded-lg bg-blue-600 text-white px-4 py-2 text-sm font-medium after:bg-blue-400",
                          allowedContent: "text-xs text-neutral-600",
                        }}
                      />
                    )}
                  </div>
                )}

                {/* Notes */}
                <div>
                  <label htmlFor="notes" className="mb-1 block text-sm font-medium text-neutral-700">
                    Notes (optionnel)
                  </label>
                  <textarea
                    id="notes"
                    name="notes"
                    value={formData.notes}
                    onChange={handleChange}
                    rows={3}
                    className="w-full rounded-lg border border-neutral-300 px-4 py-2 focus:border-yellow-500 focus:outline-none focus:ring-2 focus:ring-yellow-500/20 dark:bg-neutral-800 dark:text-neutral-100"
                    placeholder="Instructions de livraison, commentaires..."
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-yellow-500 px-6 py-3 text-sm font-medium text-white shadow-sm hover:bg-yellow-600 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
                    Traitement en cours...
                  </>
                ) : (
                  <>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={1.5}
                      stroke="currentColor"
                      className="h-5 w-5"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                      />
                    </svg>
                    Passer la commande
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
              <h2 className="mb-4 text-xl font-bold text-neutral-900">Récapitulatif</h2>

              <div className="mb-4 space-y-3 border-b border-neutral-200 pb-4">
                {cart.map((item) => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span className="text-neutral-600">
                      {item.name} × {item.quantity}
                    </span>
                    <span className="font-medium text-neutral-900">
                      {(item.price * item.quantity).toFixed(2)} TND
                    </span>
                  </div>
                ))}
              </div>

              <div className="space-y-3 border-b border-neutral-200 pb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-neutral-600">Sous-total</span>
                  <span className="font-medium text-neutral-900">{totalPrice.toFixed(2)} TND</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-neutral-600">Livraison</span>
                  <span className="font-medium text-yellow-600">Gratuite</span>
                </div>
              </div>

              <div className="mt-4 flex justify-between">
                <span className="text-lg font-bold text-neutral-900">Total</span>
                <span className="text-lg font-bold text-neutral-900">{totalPrice.toFixed(2)} TND</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


