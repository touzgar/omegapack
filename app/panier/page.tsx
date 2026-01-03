"use client";

import { useCart } from "@/contexts/CartContext";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Navbar from "@/components/Navbar";
import Link from "next/link";
import Image from "next/image";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight, Package } from "lucide-react";

export default function PanierPage() {
  const { cart, removeFromCart, updateQuantity, totalPrice, totalItems } = useCart();
  const { data: session, status } = useSession();
  const router = useRouter();

  // Redirect to login if not authenticated
  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/auth/signin?callbackUrl=/panier");
    }
  }, [status, router]);

  // Show loading while checking authentication
  if (status === "loading") {
    return (
      <>
        <Navbar />
        <div className="flex min-h-screen items-center justify-center bg-neutral-50 dark:bg-neutral-900">
          <div className="text-center">
            <div className="mb-4 inline-block h-12 w-12 animate-spin rounded-full border-4 border-yellow-500 border-t-transparent"></div>
            <p className="text-neutral-600 dark:text-neutral-400">Vérification de votre session...</p>
          </div>
        </div>
      </>
    );
  }

  // Don't render cart if not authenticated
  if (!session) {
    return null;
  }

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-neutral-50 dark:bg-neutral-950 transition-colors">
        <Navbar />
        <div className="mx-auto max-w-7xl px-6 py-16">
          <Card className="text-center border-2 shadow-2xl overflow-hidden">
            <CardHeader className="pb-8" style={{ background: 'linear-gradient(to bottom right, #2563EB10, #1D4ED810)' }}>
              <div className="mx-auto mb-6 flex h-32 w-32 items-center justify-center rounded-full shadow-2xl" style={{ background: 'linear-gradient(to bottom right, #2563EB, #1D4ED8)' }}>
                <ShoppingBag className="h-16 w-16 text-white" />
              </div>
              <CardTitle className="text-3xl sm:text-4xl mb-3">Votre panier est vide</CardTitle>
              <CardDescription className="text-base">
                Découvrez nos produits d&apos;emballage en verre et ajoutez-les à votre panier
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-8 pb-8">
              <Link href="/products">
                <Button size="lg" className="gap-2 text-base px-8 py-6">
                  <Package className="h-5 w-5" />
                  Découvrir nos produits
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-950 transition-colors">
      <Navbar />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-6 sm:py-8">
        {/* Header */}
        <div className="mb-6 sm:mb-8 flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl shadow-lg" style={{ background: 'linear-gradient(to bottom right, #2563EB, #1D4ED8)' }}>
            <ShoppingBag className="h-7 w-7 text-white" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-4xl font-black text-transparent bg-clip-text" style={{ backgroundImage: 'linear-gradient(to right, #2563EB, #1D4ED8, #1D4ED8)' }}>
              Mon Panier
            </h1>
            <p className="text-sm text-neutral-600 dark:text-neutral-400">
              {totalItems} {totalItems > 1 ? "articles" : "article"} dans votre panier
            </p>
          </div>
        </div>

        <div className="grid gap-6 sm:gap-8 lg:grid-cols-3">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item, index) => {
              const gradients = [
                "from-yellow-400 to-yellow-600",
                "from-yellow-400 to-yellow-600",
                "from-yellow-400 to-yellow-600",
                "from-yellow-400 to-yellow-600",
              ];
              const gradient = gradients[index % gradients.length];

              return (
                <Card key={item.id} className="overflow-hidden border-2 hover:shadow-xl transition-all group">
                  <div className="flex flex-col sm:flex-row gap-4 p-4 sm:p-6">
                    {/* Product Image */}
                    <div className="relative h-32 sm:h-28 sm:w-28 flex-shrink-0 overflow-hidden rounded-xl bg-gradient-to-br shadow-lg">
                      {item.image ? (
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          className="object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                      ) : (
                        <div className={`flex h-full w-full items-center justify-center bg-gradient-to-br ${gradient}`}>
                          <Package className="h-12 w-12 text-white" />
                        </div>
                      )}
                      <Badge
                        variant="success"
                        className="absolute top-2 right-2 shadow-lg"
                      >
                        En stock
                      </Badge>
                    </div>

                    {/* Product Info */}
                    <div className="flex flex-1 flex-col justify-between gap-4">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex-1">
                          <h3 className="text-lg font-bold text-neutral-900 dark:text-neutral-100 mb-1">
                            {item.name}
                          </h3>
                          <div className="flex items-center gap-2">
                            <Badge variant="outline" className="text-xs">
                              {item.price.toFixed(2)} TND / unité
                            </Badge>
                          </div>
                        </div>
                        {/* Item Total - Mobile */}
                        <div className="sm:hidden text-right">
                          <p className="text-xl font-black bg-gradient-to-r from-yellow-600 to-amber-600 bg-clip-text text-transparent">
                            {(item.price * item.quantity).toFixed(2)} TND
                          </p>
                        </div>
                      </div>

                      {/* Quantity Controls */}
                      <div className="flex items-center justify-between sm:justify-start gap-3">
                        <div className="flex items-center gap-1 rounded-xl border-2 border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 shadow-sm">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="h-10 w-10 rounded-l-xl"
                          >
                            <Minus className="h-4 w-4" />
                          </Button>
                          <span className="min-w-[3rem] text-center font-bold text-neutral-900 dark:text-neutral-100">
                            {item.quantity}
                          </span>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            disabled={item.quantity >= item.stock}
                            className="h-10 w-10 rounded-r-xl"
                          >
                            <Plus className="h-4 w-4" />
                          </Button>
                        </div>
                        <Button
                          variant="destructive"
                          size="sm"
                          onClick={() => removeFromCart(item.id)}
                          className="gap-2"
                        >
                          <Trash2 className="h-4 w-4" />
                          <span className="hidden sm:inline">Supprimer</span>
                        </Button>
                      </div>
                    </div>

                    {/* Item Total - Desktop */}
                    <div className="hidden sm:flex flex-col items-end justify-center">
                      <p className="text-2xl font-black bg-gradient-to-r from-yellow-600 to-amber-600 bg-clip-text text-transparent">
                        {(item.price * item.quantity).toFixed(2)} TND
                      </p>
                      <p className="text-xs text-neutral-500 dark:text-neutral-400">
                        {item.quantity} × {item.price.toFixed(2)} TND
                      </p>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24 border-2 shadow-2xl overflow-hidden">
              <CardHeader className="bg-gradient-to-br from-yellow-50 to-amber-50 dark:from-yellow-950 dark:to-amber-950">
                <CardTitle className="flex items-center gap-2">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-yellow-500 to-amber-500 shadow-lg">
                    <ShoppingBag className="h-5 w-5 text-white" />
                  </div>
                  Résumé de la commande
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                <div className="space-y-3 border-b border-neutral-200 dark:border-neutral-800 pb-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-neutral-600 dark:text-neutral-400">
                      Articles ({totalItems})
                    </span>
                    <Badge variant="outline" className="font-bold">
                      {totalPrice.toFixed(2)} TND
                    </Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-neutral-600 dark:text-neutral-400">
                      Livraison
                    </span>
                    <Badge variant="success" className="font-bold">
                      🚚 Gratuite
                    </Badge>
                  </div>
                </div>

                <div className="flex justify-between items-center py-4 border-b border-neutral-200 dark:border-neutral-800">
                  <span className="text-xl font-black text-neutral-900 dark:text-neutral-100">
                    Total
                  </span>
                  <span className="text-2xl font-black bg-gradient-to-r from-yellow-600 to-amber-600 bg-clip-text text-transparent">
                    {totalPrice.toFixed(2)} TND
                  </span>
                </div>

                <div className="space-y-3 pt-2">
                  <Link href="/checkout">
                    <Button size="lg" className="w-full gap-2 text-base">
                      Passer la commande
                      <ArrowRight className="h-5 w-5" />
                    </Button>
                  </Link>

                  <Link href="/products">
                    <Button variant="outline" size="lg" className="w-full gap-2">
                      <Package className="h-5 w-5" />
                      Continuer mes achats
                    </Button>
                  </Link>
                </div>

                {/* Trust Badges */}
                <div className="pt-4 border-t border-neutral-200 dark:border-neutral-800 space-y-2">
                  <div className="flex items-center gap-2 text-xs text-neutral-600 dark:text-neutral-400">
                    <Badge variant="secondary" className="text-xs">
                      ✓
                    </Badge>
                    <span>Paiement sécurisé</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-neutral-600 dark:text-neutral-400">
                    <Badge variant="secondary" className="text-xs">
                      ✓
                    </Badge>
                    <span>Livraison rapide</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-neutral-600 dark:text-neutral-400">
                    <Badge variant="secondary" className="text-xs">
                      ✓
                    </Badge>
                    <span>Garantie qualité</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}



