"use client";

import { useEffect, useState } from "react";
import { useCart } from "@/contexts/CartContext";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Image from "next/image";

interface Product {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  price: number;
  stock: number;
  image: string | null;
  status: string;
}

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [addedToCart, setAddedToCart] = useState<string | null>(null);
  const { addToCart } = useCart();
  const { data: session } = useSession();
  const router = useRouter();

  useEffect(() => {
    fetch("/api/admin/products")
      .then((res) => res.json())
      .then((data) => {
        // Filter only ACTIVE products
        const activeProducts = data.products?.filter((p: Product) => p.status === "ACTIVE") || [];
        setProducts(activeProducts);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching products:", error);
        setLoading(false);
      });
  }, []);

  const handleAddToCart = (product: Product) => {
    // Check if user is logged in
    if (!session) {
      router.push("/auth/signin?callbackUrl=/products");
      return;
    }

    addToCart({
      id: product.id,
      name: product.name,
      price: Number(product.price),
      image: product.image || undefined,
      stock: product.stock,
    });

    // Show success feedback
    setAddedToCart(product.id);
    setTimeout(() => setAddedToCart(null), 2000);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-neutral-50">
        <Navbar />
        <div className="mx-auto max-w-7xl px-6 py-16">
          <div className="flex items-center justify-center">
            <div className="h-12 w-12 animate-spin rounded-full border-4 border-t-transparent" style={{ borderColor: '#2563EB transparent transparent transparent' }}></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-neutral-50 via-yellow-50/30 to-amber-50/30">
      {/* Animated Background Orbs */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-40 top-40 h-96 w-96 animate-pulse rounded-full blur-3xl" style={{ background: 'radial-gradient(circle, rgba(37,99,235,0.2), transparent)' }}></div>
        <div className="absolute -right-40 top-1/4 h-96 w-96 animate-pulse rounded-full blur-3xl" style={{ background: 'radial-gradient(circle, rgba(29,78,216,0.2), transparent)', animationDelay: '2s' }}></div>
        <div className="absolute bottom-40 left-1/2 h-96 w-96 animate-pulse rounded-full blur-3xl" style={{ background: 'radial-gradient(circle, rgba(204,204,0,0.2), transparent)', animationDelay: '4s' }}></div>
      </div>

      <Navbar />

      {/* Hero Section - Ultra Modern & Responsive */}
      <div className="relative overflow-hidden py-16 sm:py-20 md:py-24 pt-24 sm:pt-28 md:pt-32" style={{ background: 'linear-gradient(to bottom right, #2563EB, #1D4ED8, #1D4ED8)' }}>
        {/* Decorative Elements */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzRjMC0yLjIxIDEuNzktNCA0LTRzNCAxLjc5IDQgNC0xLjc5IDQtNCA0LTQtMS43OS00LTR6bTAgMTBjMC0yLjIxIDEuNzktNCA0LTRzNCAxLjc5IDQgNC0xLjc5IDQtNCA0LTQtMS43OS00LTR6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-20"></div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6">
            <div className="flex h-14 w-14 sm:h-16 md:h-20 sm:w-16 md:w-20 items-center justify-center rounded-2xl sm:rounded-3xl bg-white/20 shadow-2xl backdrop-blur-xl flex-shrink-0">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="h-7 w-7 sm:h-8 md:h-10 sm:w-8 md:w-10 text-white">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 21v-7.5a.75.75 0 0 1 .75-.75h3a.75.75 0 0 1 .75.75V21m-4.5 0H2.36m11.14 0H18m0 0h3.64m-1.39 0V9.349M3.75 21V9.349m0 0a3.001 3.001 0 0 0 3.75-.615A2.993 2.993 0 0 0 9.75 9.75c.896 0 1.7-.393 2.25-1.016a2.993 2.993 0 0 0 2.25 1.016c.896 0 1.7-.393 2.25-1.015a3.001 3.001 0 0 0 3.75.614m-16.5 0a3.004 3.004 0 0 1-.621-4.72l1.189-1.19A1.5 1.5 0 0 1 3.129 3h17.742a1.5 1.5 0 0 1 1.06.44l1.19 1.189a3 3 0 0 1-.621 4.72M6.75 18h3.75a.75.75 0 0 0 .75-.75V13.5a.75.75 0 0 0-.75-.75H6.75a.75.75 0 0 0-.75.75v3.75c0 .414.336.75.75.75Z" />
              </svg>
            </div>
            <div>
              <h1 className="mb-2 sm:mb-3 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white drop-shadow-2xl">
                🛍️ Nos Produits
              </h1>
              <p className="text-base sm:text-lg md:text-xl font-semibold text-white/90 drop-shadow-lg">
                ✨ Découvrez notre collection de bouteilles en verre premium
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Products Grid - Enhanced & Responsive */}
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 py-12 sm:py-16">
        {products.length === 0 ? (
          <div className="overflow-hidden rounded-2xl sm:rounded-3xl border border-white/20 bg-white/80 p-8 sm:p-12 md:p-20 text-center shadow-2xl backdrop-blur-xl">
            <div className="mx-auto mb-4 sm:mb-6 flex h-16 w-16 sm:h-20 md:h-24 sm:w-20 md:w-24 items-center justify-center rounded-2xl sm:rounded-3xl shadow-lg" style={{ background: 'linear-gradient(to bottom right, #2563EB20, #1D4ED820)' }}>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="h-8 w-8 sm:h-10 md:h-12 sm:w-10 md:w-12" style={{ color: '#1D4ED8' }}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 21v-7.5a.75.75 0 0 1 .75-.75h3a.75.75 0 0 1 .75.75V21m-4.5 0H2.36m11.14 0H18m0 0h3.64m-1.39 0V9.349M3.75 21V9.349m0 0a3.001 3.001 0 0 0 3.75-.615A2.993 2.993 0 0 0 9.75 9.75c.896 0 1.7-.393 2.25-1.016a2.993 2.993 0 0 0 2.25 1.016c.896 0 1.7-.393 2.25-1.015a3.001 3.001 0 0 0 3.75.614m-16.5 0a3.004 3.004 0 0 1-.621-4.72l1.189-1.19A1.5 1.5 0 0 1 3.129 3h17.742a1.5 1.5 0 0 1 1.06.44l1.19 1.189a3 3 0 0 1-.621 4.72M6.75 18h3.75a.75.75 0 0 0 .75-.75V13.5a.75.75 0 0 0-.75-.75H6.75a.75.75 0 0 0-.75.75v3.75c0 .414.336.75.75.75Z" />
              </svg>
            </div>
            <p className="text-lg sm:text-xl md:text-2xl font-bold text-neutral-600">Aucun produit disponible pour le moment.</p>
          </div>
        ) : (
          <div className="grid gap-4 sm:gap-6 md:gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((product) => (
              <div
                key={product.id}
                className="group relative flex flex-col overflow-hidden rounded-2xl sm:rounded-3xl border-2 shadow-xl sm:shadow-2xl backdrop-blur-xl transition-all hover:scale-[1.02] sm:hover:scale-[1.03] hover:-translate-y-1 sm:hover:-translate-y-2"
                style={{ borderColor: '#2563EB40', background: 'rgba(255,255,255,0.95)' }}
              >
                {/* Gradient Glow Effect - Yellow */}
                <div className="absolute -inset-1 rounded-2xl sm:rounded-3xl opacity-0 blur-xl transition-opacity group-hover:opacity-30" style={{ background: 'linear-gradient(to right, #2563EB, #1D4ED8)' }}></div>

                {/* Product Image - Enhanced */}
                <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-neutral-100 to-neutral-200">
                  {product.image ? (
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover transition-all duration-700 group-hover:scale-110 sm:group-hover:scale-125 group-hover:rotate-2 sm:group-hover:rotate-3"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center" style={{ background: 'linear-gradient(to bottom right, #FFFEF0, #FFF9E0)' }}>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={2}
                        stroke="currentColor"
                        className="h-12 w-12 sm:h-16 md:h-20 sm:w-16 md:w-20"
                        style={{ color: '#1D4ED8' }}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M21 7.5l-2.25-1.313M21 7.5v2.25m0-2.25l-2.25 1.313M3 7.5l2.25-1.313M3 7.5l2.25 1.313M3 7.5v2.25m9 3l2.25-1.313M12 12.75l-2.25-1.313M12 12.75V15m0 6.75l2.25-1.313M12 21.75V19.5m0 2.25l-2.25-1.313m0-16.875L12 2.25l2.25 1.313M21 14.25v2.25l-2.25 1.313m-13.5 0L3 16.5v-2.25"
                        />
                      </svg>
                    </div>
                  )}

                  {/* Stock Badge - Enhanced */}
                  {product.stock <= 0 && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/70 backdrop-blur-md">
                      <span className="animate-pulse rounded-xl sm:rounded-2xl bg-gradient-to-r from-red-600 to-pink-600 px-4 sm:px-6 py-2 sm:py-3 text-sm sm:text-base font-black text-white shadow-2xl">
                        ❌ Rupture
                      </span>
                    </div>
                  )}
                  {product.stock > 0 && product.stock <= 5 && (
                    <div className="absolute right-2 sm:right-4 top-2 sm:top-4 animate-pulse rounded-xl sm:rounded-2xl px-2 sm:px-4 py-1 sm:py-2 text-xs sm:text-sm font-black text-white shadow-2xl" style={{ background: 'linear-gradient(135deg, #2563EB, #1D4ED8, #1D4ED8)' }}>
                      Stock limité
                    </div>
                  )}

                  {/* New Badge for Good Stock */}
                  {product.stock > 5 && (
                    <div className="absolute left-2 sm:left-4 top-2 sm:top-4 rounded-xl sm:rounded-2xl" style={{ background: 'linear-gradient(to right, #2563EB, #1D4ED8)' }}>
                      <div className="px-2 sm:px-4 py-1 sm:py-2 text-xs sm:text-sm font-black text-neutral-900 shadow-2xl">
                        En stock
                      </div>
                    </div>
                  )}
                </div>

                {/* Product Info - Enhanced */}
                <div className="relative flex flex-1 flex-col p-4 sm:p-5 md:p-6">
                  <h3 className="mb-2 sm:mb-3 bg-gradient-to-r from-neutral-900 to-neutral-700 bg-clip-text text-base sm:text-lg md:text-xl font-black text-transparent line-clamp-2">
                    {product.name}
                  </h3>
                  {product.description && (
                    <p className="mb-3 sm:mb-5 text-xs sm:text-sm font-medium text-neutral-600 line-clamp-2 sm:line-clamp-3">
                      {product.description}
                    </p>
                  )}

                  <div className="mt-auto">
                    <div className="mb-3 sm:mb-5 rounded-xl sm:rounded-2xl border-2 p-3 sm:p-4" style={{ borderColor: '#2563EB40', background: 'linear-gradient(to bottom right, #2563EB10, #1D4ED810)' }}>
                      <div className="flex items-baseline justify-between">
                        <div>
                          <p className="text-2xl sm:text-3xl md:text-4xl font-black" style={{ color: '#1D4ED8' }}>
                            {Number(product.price).toFixed(0)} <span className="text-sm sm:text-base">TND</span>
                          </p>
                          <p className="mt-1 sm:mt-2 flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm font-bold text-neutral-600">
                            <span className="flex h-5 w-5 sm:h-6 sm:w-6 items-center justify-center rounded-full text-white" style={{ background: '#2563EB' }}>
                              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="h-3 w-3 sm:h-4 sm:w-4">
                                <path strokeLinecap="round" strokeLinejoin="round" d="m20.25 7.5-.625 10.632a2.25 2.25 0 0 1-2.247 2.118H6.622a2.25 2.25 0 0 1-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125Z" />
                              </svg>
                            </span>
                            {product.stock} en stock
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Add to Cart Button - Responsive */}
                    <button
                      onClick={() => handleAddToCart(product)}
                      disabled={product.stock <= 0 || addedToCart === product.id}
                      className="group/btn relative w-full overflow-hidden rounded-xl sm:rounded-2xl px-4 sm:px-6 py-3 sm:py-4 text-sm sm:text-base font-black shadow-xl sm:shadow-2xl transition-all hover:scale-105 sm:hover:scale-110 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100"
                      style={addedToCart === product.id
                        ? { background: 'linear-gradient(135deg, #22c55e, #10b981)', color: 'white', boxShadow: '0 15px 40px rgba(34,197,94,0.3)' }
                        : { background: 'linear-gradient(135deg, #2563EB, #1D4ED8, #1D4ED8)', color: '#1a1a1a', boxShadow: '0 15px 40px rgba(37,99,235,0.3)' }
                      }
                    >
                      {/* Animated Shine Effect */}
                      <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover/btn:translate-x-full"></div>

                      <div className="relative flex items-center justify-center gap-2 sm:gap-3">
                        {addedToCart === product.id ? (
                          <>
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="h-4 w-4 sm:h-5 sm:w-5">
                              <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                            </svg>
                            <span className="text-sm sm:text-base">✅ Ajouté</span>
                          </>
                        ) : (
                          <>
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="h-4 w-4 sm:h-5 sm:w-5 transition-transform group-hover/btn:scale-110">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z" />
                            </svg>
                            <span className="text-sm sm:text-base">🛒 Ajouter</span>
                          </>
                        )}
                      </div>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}



