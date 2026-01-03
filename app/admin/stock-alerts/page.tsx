"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";

type Product = {
  id: string;
  name: string;
  sku: string | null;
  stock: number;
  price: number;
  image: string | null;
  status: string;
};

export default function StockAlertsPage() {
  const [lowStockProducts, setLowStockProducts] = useState<Product[]>([]);
  const [outOfStockProducts, setOutOfStockProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await fetch("/api/admin/products");
      const data = await res.json();
      
      const products = data.products || [];
      
      // Filter low stock (1-5 units)
      const lowStock = products.filter((p: Product) => p.stock > 0 && p.stock <= 5 && p.status === "ACTIVE");
      
      // Filter out of stock (0 units)
      const outOfStock = products.filter((p: Product) => p.stock === 0 && p.status === "ACTIVE");
      
      setLowStockProducts(lowStock);
      setOutOfStockProducts(outOfStock);
    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-emerald-200 border-t-emerald-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-0">
        <div>
          <h1 className="bg-gradient-to-r from-neutral-900 via-emerald-900 to-teal-900 bg-clip-text text-2xl sm:text-3xl lg:text-4xl font-black text-transparent">
            ⚠️ Alertes de Stock
          </h1>
          <p className="mt-1 sm:mt-2 text-xs sm:text-sm text-neutral-600">
            Surveillez les produits avec un stock faible ou en rupture
          </p>
        </div>
        <Link
          href="/admin/products"
          className="rounded-xl sm:rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 px-4 sm:px-6 py-2 sm:py-3 text-xs sm:text-sm font-bold text-white shadow-lg shadow-emerald-500/30 transition-all hover:shadow-xl hover:shadow-emerald-500/40"
        >
          Gérer les Produits
        </Link>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:gap-6 grid-cols-1 md:grid-cols-2">
        <div className="group relative overflow-hidden rounded-xl sm:rounded-2xl border border-white/20 bg-white/80 p-4 sm:p-6 shadow-xl backdrop-blur-xl transition-all hover:scale-105">
          <div className="absolute right-3 sm:right-4 top-3 sm:top-4 text-3xl sm:text-4xl lg:text-5xl opacity-20">⚠️</div>
          <div className="relative">
            <div className="text-xs sm:text-sm font-semibold" style={{ color: '#1D4ED8' }}>Stock Faible</div>
            <div className="mt-1 sm:mt-2 text-3xl sm:text-4xl font-black text-neutral-900">{lowStockProducts.length}</div>
            <div className="mt-1 text-xs text-neutral-500">Produits avec 1-5 unités</div>
          </div>
        </div>

        <div className="group relative overflow-hidden rounded-xl sm:rounded-2xl border border-white/20 bg-white/80 p-4 sm:p-6 shadow-xl backdrop-blur-xl transition-all hover:scale-105">
          <div className="absolute right-3 sm:right-4 top-3 sm:top-4 text-3xl sm:text-4xl lg:text-5xl opacity-20">❌</div>
          <div className="relative">
            <div className="text-xs sm:text-sm font-semibold text-red-600">Rupture de Stock</div>
            <div className="mt-1 sm:mt-2 text-3xl sm:text-4xl font-black text-neutral-900">{outOfStockProducts.length}</div>
            <div className="mt-1 text-xs text-neutral-500">Produits à 0 unité</div>
          </div>
        </div>
      </div>

      {/* Out of Stock Products */}
      {outOfStockProducts.length > 0 && (
        <div className="rounded-2xl sm:rounded-3xl border border-red-200/60 bg-red-50/50 p-4 sm:p-6 shadow-xl backdrop-blur">
          <h2 className="mb-3 sm:mb-4 flex items-center gap-2 text-lg sm:text-xl font-bold text-red-900">
            <span>❌</span>
            <span className="truncate">Rupture de Stock ({outOfStockProducts.length})</span>
          </h2>
          <div className="grid gap-3 sm:gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {outOfStockProducts.map((product) => (
              <ProductCard key={product.id} product={product} type="out-of-stock" />
            ))}
          </div>
        </div>
      )}

      {/* Low Stock Products */}
      {lowStockProducts.length > 0 && (
        <div className="rounded-2xl sm:rounded-3xl border border-amber-200/60 bg-amber-50/50 p-4 sm:p-6 shadow-xl backdrop-blur">
          <h2 className="mb-3 sm:mb-4 flex items-center gap-2 text-lg sm:text-xl font-bold text-amber-900">
            <span>⚠️</span>
            <span className="truncate">Stock Faible ({lowStockProducts.length})</span>
          </h2>
          <div className="grid gap-3 sm:gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {lowStockProducts.map((product) => (
              <ProductCard key={product.id} product={product} type="low-stock" />
            ))}
          </div>
        </div>
      )}

      {/* Empty State */}
      {lowStockProducts.length === 0 && outOfStockProducts.length === 0 && (
        <div className="rounded-2xl sm:rounded-3xl border border-white/60 bg-white/80 p-8 sm:p-12 text-center shadow-xl backdrop-blur">
          <div className="mb-3 sm:mb-4 text-4xl sm:text-6xl">✅</div>
          <h3 className="text-lg sm:text-xl font-bold text-neutral-900">Tout va bien!</h3>
          <p className="mt-2 text-sm sm:text-base text-neutral-600">Aucun produit avec un stock faible ou en rupture</p>
        </div>
      )}
    </div>
  );
}

function ProductCard({ product, type }: { product: Product; type: "low-stock" | "out-of-stock" }) {
  const bgColor = type === "out-of-stock" ? "from-yellow-400 to-yellow-600" : "from-yellow-400 to-yellow-600";
  const textColor = type === "out-of-stock" ? "text-yellow-700" : "text-yellow-700";

  return (
    <Link
      href={`/admin/products`}
      className="group relative overflow-hidden rounded-xl sm:rounded-2xl border border-white/60 bg-white p-3 sm:p-4 shadow-lg transition-all hover:scale-105 hover:shadow-xl"
    >
      <div className="flex items-start gap-2 sm:gap-3">
        {product.image ? (
          <Image src={product.image} alt={product.name} width={64} height={64} className="h-12 w-12 sm:h-16 sm:w-16 rounded-lg sm:rounded-xl object-cover flex-shrink-0" />
        ) : (
          <div className={`flex h-12 w-12 sm:h-16 sm:w-16 items-center justify-center rounded-lg sm:rounded-xl bg-gradient-to-br ${bgColor} text-xl sm:text-2xl text-white flex-shrink-0`}>
            🍾
          </div>
        )}
        <div className="flex-1 min-w-0">
          <h3 className="text-sm sm:text-base font-bold text-neutral-900 line-clamp-1">{product.name}</h3>
          {product.sku && <p className="text-xs text-neutral-500 truncate">SKU: {product.sku}</p>}
          <div className="mt-1 sm:mt-2 flex flex-wrap items-center gap-1 sm:gap-2">
            <span className={`inline-flex items-center rounded-full px-2 sm:px-2.5 py-0.5 text-xs font-bold ${textColor} ${type === "out-of-stock" ? "bg-red-100" : "bg-amber-100"} whitespace-nowrap`}>
              {product.stock} unités
            </span>
            <span className="text-xs sm:text-sm font-semibold text-emerald-700 whitespace-nowrap">{Number(product.price).toFixed(2)} TND</span>
          </div>
        </div>
      </div>
    </Link>
  );
}


