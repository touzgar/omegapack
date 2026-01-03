'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { createPortal } from 'react-dom';

type Category = { id: string; name: string };

type Product = {
  id: string;
  name: string;
  sku: string | null;
  price: number;
  stock: number;
  image: string | null;
  status: 'ACTIVE' | 'INACTIVE' | 'DRAFT';
  category?: { name: string } | null;
};

// Action Dropdown Component
function ActionDropdown({
  productId,
  productName,
  onClose,
  onEdit,
  onDelete,
}: {
  productId: string;
  productName: string;
  onClose: () => void;
  onEdit: () => void;
  onDelete: () => void;
}) {
  const [position, setPosition] = useState({ top: 0, left: 0 });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);

    const updatePosition = () => {
      const button = document.getElementById(`action-btn-${productId}`);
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
  }, [productId]);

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
              onEdit();
              onClose();
            }}
            className="flex w-full items-center gap-3 px-4 py-2.5 text-sm font-medium text-neutral-700 transition-colors hover:bg-emerald-50 hover:text-emerald-600"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
            Modifier
          </button>

          <div className="my-1 h-px bg-neutral-200" />

          <button
            onClick={() => {
              if (confirm(`Êtes-vous sûr de vouloir supprimer "${productName}" ?`)) {
                onDelete();
              }
              onClose();
            }}
            className="flex w-full items-center gap-3 px-4 py-2.5 text-sm font-medium text-neutral-700 transition-colors hover:bg-red-50 hover:text-red-600"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
            Supprimer
          </button>
        </div>
      </div>
    </>
  );

  return createPortal(dropdownContent, document.body);
}

export default function AdminProductsPage() {
  const router = useRouter();
  const [, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);

  async function load() {
    setLoading(true);
    const [cats, prods] = await Promise.all([
      fetch('/api/admin/categories').then(r => r.json()),
      fetch('/api/admin/products').then(r => r.json()),
    ]);
    setCategories(cats.categories);
    setProducts(prods.products);
    setLoading(false);
  }

  useEffect(() => { load(); }, []);

  async function removeProduct(id: string) {
    const res = await fetch('/api/admin/products/delete', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id }) });
    if (res.ok) load();
  }

  // Statistics
  const stats = useMemo(() => {
    const total = products.length;
    const inStock = products.filter(p => p.stock > 0).length;
    const lowStock = products.filter(p => p.stock > 0 && p.stock <= 10).length;
    const outOfStock = products.filter(p => p.stock === 0).length;
    const totalValue = products.reduce((sum, p) => sum + (p.price * p.stock), 0);
    const avgPrice = total > 0 ? products.reduce((sum, p) => sum + p.price, 0) / total : 0;

    return { total, inStock, lowStock, outOfStock, totalValue, avgPrice };
  }, [products]);

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-0">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900">Produits</h1>
          <p className="mt-1 text-xs sm:text-sm text-neutral-600">Gérez votre catalogue de produits ({stats.total} produits)</p>
        </div>
        <button
          onClick={() => router.push('/admin/products/add')}
          className="flex items-center gap-2 rounded-lg sm:rounded-xl px-4 sm:px-6 py-2 sm:py-3 text-xs sm:text-sm font-semibold text-white shadow-lg transition-all hover:shadow-xl"
          style={{ background: 'linear-gradient(to right, #2563EB, #1D4ED8)' }}
        >
          <svg className="h-4 w-4 sm:h-5 sm:w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          <span className="hidden sm:inline">Add Product</span>
          <span className="sm:hidden">Add</span>
        </button>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Produits"
          value={stats.total}
          subtitle={`${stats.inStock} en stock`}
          icon=""
          gradient="#2563EB"
        />
        <StatCard
          title="En Stock"
          value={stats.inStock}
          subtitle={`${Math.round((stats.inStock / (stats.total || 1)) * 100)}% disponible`}
          icon=""
          gradient="#2563EB"
        />
        <StatCard
          title="Stock Faible"
          value={stats.lowStock}
          subtitle={`${stats.outOfStock} rupture de stock`}
          icon=""
          gradient="#2563EB"
        />
        <StatCard
          title="Valeur Inventaire"
          value={`${stats.totalValue.toFixed(0)} TND`}
          subtitle={`Moy ${stats.avgPrice.toFixed(2)} TND`}
          icon=""
          gradient="#2563EB"
        />
      </div>

      {/* Products table */}
      <div className="overflow-hidden rounded-xl sm:rounded-2xl border border-neutral-200/60 bg-white/80 shadow-lg backdrop-blur">
        <div className="border-b border-neutral-200/60 bg-gradient-to-r from-neutral-50 to-white px-4 sm:px-6 py-3 sm:py-4">
          <h2 className="text-base sm:text-lg font-bold text-neutral-900">Liste des produits</h2>
          <p className="text-xs text-neutral-600">{products.length} produit{products.length > 1 ? 's' : ''} au total</p>
        </div>

        {loading ? (
          <div className="flex items-center justify-center p-12">
            <div className="text-center">
              <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-emerald-200 border-t-emerald-600" />
              <p className="mt-4 text-sm text-neutral-500">Chargement des produits...</p>
            </div>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead>
                <tr className="border-b border-neutral-200/60 bg-neutral-50/50 text-left text-xs font-semibold uppercase tracking-wide text-neutral-600">
                  <th className="px-3 sm:px-6 py-2 sm:py-3">Image</th>
                  <th className="px-3 sm:px-6 py-2 sm:py-3">Nom</th>
                  <th className="px-3 sm:px-6 py-2 sm:py-3 hidden md:table-cell">SKU</th>
                  <th className="px-3 sm:px-6 py-2 sm:py-3">Prix</th>
                  <th className="px-3 sm:px-6 py-2 sm:py-3">Stock</th>
                  <th className="px-3 sm:px-6 py-2 sm:py-3 hidden lg:table-cell">Status</th>
                  <th className="px-3 sm:px-6 py-2 sm:py-3 hidden xl:table-cell">Catégorie</th>
                  <th className="px-3 sm:px-6 py-2 sm:py-3">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200/60">
                {products.map(p => (
                  <tr key={p.id} className="transition-colors hover:bg-neutral-50/50">
                    <td className="px-3 sm:px-6 py-3 sm:py-4">
                      <div className="relative h-10 w-10 sm:h-12 sm:w-12 overflow-hidden rounded-lg border border-neutral-200 bg-neutral-50">
                        {p.image ? (
                          <Image
                            src={p.image}
                            alt={p.name}
                            fill
                            className="object-cover"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center text-neutral-400">
                            <svg className="h-5 w-5 sm:h-6 sm:w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="px-3 sm:px-6 py-3 sm:py-4 text-xs sm:text-sm font-medium text-neutral-900 max-w-[150px] truncate">{p.name}</td>
                    <td className="px-3 sm:px-6 py-3 sm:py-4 font-mono text-xs text-neutral-600 hidden md:table-cell">{p.sku ?? '—'}</td>
                    <td className="px-3 sm:px-6 py-3 sm:py-4 text-xs sm:text-sm font-semibold whitespace-nowrap" style={{ color: '#1D4ED8' }}>{Number(p.price).toFixed(2)} TND</td>
                    <td className="px-3 sm:px-6 py-3 sm:py-4 text-xs sm:text-sm text-neutral-700">
                      <span className={`inline-flex items-center rounded-full px-2 sm:px-2.5 py-0.5 text-xs font-semibold ${p.stock > 10 ? 'bg-yellow-100 text-yellow-700' : p.stock > 0 ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'}`}>
                        {p.stock}
                      </span>
                    </td>
                    <td className="px-3 sm:px-6 py-3 sm:py-4 hidden lg:table-cell">
                      <span className={`inline-flex items-center gap-1.5 rounded-full px-2 sm:px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap ${
                        p.status === 'ACTIVE' ? 'bg-emerald-100 text-emerald-700' :
                        p.status === 'INACTIVE' ? 'bg-red-100 text-red-700' :
                        'bg-amber-100 text-amber-700'
                      }`}>
                        <span className={`inline-block h-1.5 w-1.5 rounded-full ${
                          p.status === 'ACTIVE' ? 'bg-emerald-500' :
                          p.status === 'INACTIVE' ? 'bg-red-500' :
                          'bg-amber-500'
                        }`}></span>
                        {p.status}
                      </span>
                    </td>
                    <td className="px-3 sm:px-6 py-3 sm:py-4 text-xs sm:text-sm text-neutral-700 hidden xl:table-cell truncate max-w-[120px]">{p.category?.name ?? '—'}</td>
                    <td className="px-3 sm:px-6 py-3 sm:py-4">
                      <div className="relative flex justify-end">
                        <button
                          id={`action-btn-${p.id}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            setOpenMenuId(openMenuId === p.id ? null : p.id);
                          }}
                          className="inline-flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-600 shadow-sm transition-colors hover:bg-neutral-50 hover:text-neutral-900"
                        >
                          <svg className="h-3.5 w-3.5 sm:h-4 sm:w-4" viewBox="0 0 20 20" fill="currentColor">
                            <circle cx="10" cy="4" r="1.4" />
                            <circle cx="10" cy="10" r="1.4" />
                            <circle cx="10" cy="16" r="1.4" />
                          </svg>
                        </button>

                        {openMenuId === p.id && (
                          <ActionDropdown
                            productId={p.id}
                            productName={p.name}
                            onClose={() => setOpenMenuId(null)}
                            onEdit={() => router.push(`/admin/products/edit/${p.id}`)}
                            onDelete={() => removeProduct(p.id)}
                          />
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

function StatCard({ title, value, subtitle, icon, gradient }: { title: string; value: string | number; subtitle?: string; icon: string; gradient: string }) {
  // Check if gradient is a hex color or Tailwind class
  const isHexColor = gradient.startsWith('#');
  const bgStyle = isHexColor ? { background: `radial-gradient(circle, ${gradient}20, transparent)` } : {};

  return (
    <div className="group relative overflow-hidden rounded-xl sm:rounded-2xl border border-neutral-200/60 bg-white p-4 sm:p-6 shadow-lg transition-all hover:shadow-xl">
      <div
        className={`absolute -right-6 -top-6 h-20 w-20 sm:h-24 sm:w-24 rounded-full opacity-10 blur-2xl transition-all group-hover:opacity-20 ${!isHexColor ? `bg-gradient-to-br ${gradient}` : ''}`}
        style={isHexColor ? bgStyle : {}}
      />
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


