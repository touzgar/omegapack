'use client';

import { useEffect, useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { createPortal } from 'react-dom';

type Category = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  status: 'ACTIVE' | 'INACTIVE';
  createdAt: string;
  _count: { products: number };
};

// Action Dropdown Component
function ActionDropdown({
  categoryId,
  categoryName,
  onClose,
  onEdit,
  onDelete,
}: {
  categoryId: string;
  categoryName: string;
  onClose: () => void;
  onEdit: () => void;
  onDelete: () => void;
}) {
  const [position, setPosition] = useState({ top: 0, left: 0 });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);

    const updatePosition = () => {
      const button = document.getElementById(`action-btn-${categoryId}`);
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
  }, [categoryId]);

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
            className="flex w-full items-center gap-3 px-4 py-2.5 text-sm font-medium text-neutral-700 transition-colors hover:bg-violet-50 hover:text-violet-600"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
            Modifier
          </button>

          <div className="my-1 h-px bg-neutral-200" />

          <button
            onClick={() => {
              if (confirm(`Êtes-vous sûr de vouloir supprimer "${categoryName}" ?`)) {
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

export default function AdminCategoriesPage() {
  const router = useRouter();
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  async function load() {
    setLoading(true);
    const res = await fetch('/api/admin/categories');
    const data = await res.json();
    if (res.ok) setCategories(data.categories);
    setLoading(false);
  }

  useEffect(() => { load(); }, []);

  async function removeCategory(id: string) {
    const res = await fetch('/api/admin/categories/delete', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id }) });
    if (res.ok) load();
  }

  // Statistics and filtering
  const stats = useMemo(() => {
    const total = categories.length;
    const active = categories.filter(c => c.status === 'ACTIVE').length;
    const inactive = categories.filter(c => c.status === 'INACTIVE').length;
    const totalProducts = categories.reduce((sum, c) => sum + c._count.products, 0);

    return { total, active, inactive, totalProducts };
  }, [categories]);

  const filteredCategories = useMemo(() => {
    if (!searchTerm) return categories;
    const term = searchTerm.toLowerCase();
    return categories.filter(c =>
      c.name.toLowerCase().includes(term) ||
      c.description?.toLowerCase().includes(term)
    );
  }, [categories, searchTerm]);

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-0">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900">Categories</h1>
          <p className="mt-1 text-xs sm:text-sm text-neutral-600">Manage your product categories</p>
        </div>
        <button
          onClick={() => router.push('/admin/categories/add')}
          className="flex items-center gap-2 rounded-lg sm:rounded-xl px-4 sm:px-6 py-2 sm:py-3 text-xs sm:text-sm font-semibold text-white shadow-lg transition-all hover:shadow-xl"
          style={{ background: 'linear-gradient(to right, #2563EB, #1D4ED8)' }}
        >
          <svg className="h-4 w-4 sm:h-5 sm:w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          <span className="hidden sm:inline">Add Category</span>
          <span className="sm:hidden">Add</span>
        </button>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Categories"
          value={stats.total}
          subtitle="All categories"
          icon=""
          gradient="from-violet-500 to-purple-500"
        />
        <StatCard
          title="Active"
          value={stats.active}
          subtitle="Active categories"
          icon=""
          gradient="from-yellow-400 to-yellow-600"
        />
        <StatCard
          title="Inactive"
          value={stats.inactive}
          subtitle="Inactive categories"
          icon=""
          gradient="from-red-500 to-pink-500"
        />
        <StatCard
          title="Total Products"
          value={stats.totalProducts}
          subtitle="Across all categories"
          icon=""
          gradient="from-blue-500 to-cyan-500"
        />
      </div>

      {/* Search Bar */}
      <div className="rounded-xl border border-neutral-200/60 bg-white p-4 shadow-sm">
        <div className="relative">
          <svg className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-neutral-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search categories..."
            className="w-full rounded-lg border border-neutral-300 bg-white py-2 pl-10 pr-4 text-sm outline-none transition-all focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20"
          />
        </div>
      </div>

      {/* Categories table */}
      <div className="overflow-hidden rounded-xl sm:rounded-2xl border border-neutral-200/60 bg-white shadow-lg">
        <div className="border-b border-neutral-200/60 bg-gradient-to-r from-neutral-50 to-white px-4 sm:px-6 py-3 sm:py-4">
          <h2 className="text-base sm:text-lg font-bold text-neutral-900">Categories List</h2>
          <p className="text-xs text-neutral-600">{filteredCategories.length} of {categories.length} categories</p>
        </div>

        {loading ? (
          <div className="flex items-center justify-center p-8 sm:p-12">
            <div className="text-center">
              <div className="mx-auto h-10 w-10 sm:h-12 sm:w-12 animate-spin rounded-full border-4 border-emerald-200 border-t-emerald-600" />
              <p className="mt-4 text-xs sm:text-sm text-neutral-500">Chargement des catégories...</p>
            </div>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead>
                <tr className="border-b border-neutral-200/60 bg-neutral-50/50 text-left text-xs font-semibold uppercase tracking-wide text-neutral-600">
                  <th className="px-3 sm:px-6 py-2 sm:py-3">Name</th>
                  <th className="px-3 sm:px-6 py-2 sm:py-3 hidden md:table-cell">Description</th>
                  <th className="px-3 sm:px-6 py-2 sm:py-3">Products</th>
                  <th className="px-3 sm:px-6 py-2 sm:py-3 hidden lg:table-cell">Status</th>
                  <th className="px-3 sm:px-6 py-2 sm:py-3">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200/60">
                {filteredCategories.map(c => (
                  <tr key={c.id} className="transition-colors hover:bg-neutral-50/50">
                    <td className="px-3 sm:px-6 py-3 sm:py-4">
                      <div className="flex items-center gap-2 sm:gap-3">
                        <div className="flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-lg text-lg sm:text-xl shadow-lg flex-shrink-0" style={{ background: 'linear-gradient(to bottom right, #2563EB, #1D4ED8)' }}>
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs sm:text-sm font-semibold text-neutral-900 truncate">{c.name}</div>
                          <div className="text-xs text-neutral-500 truncate">/{c.slug}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-3 sm:px-6 py-3 sm:py-4 hidden md:table-cell">
                      <div className="max-w-xs text-xs sm:text-sm text-neutral-600 truncate">
                        {c.description || <span className="italic text-neutral-400">No description</span>}
                      </div>
                    </td>
                    <td className="px-3 sm:px-6 py-3 sm:py-4">
                      <a
                        href={`/admin/products?category=${c.id}`}
                        className="text-xs sm:text-sm font-medium text-violet-600 hover:text-violet-700 hover:underline whitespace-nowrap"
                      >
                        {c._count.products} <span className="hidden sm:inline">products</span>
                      </a>
                    </td>
                    <td className="px-3 sm:px-6 py-3 sm:py-4 hidden lg:table-cell">
                      <span className={`inline-flex items-center gap-1.5 rounded-full px-2 sm:px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap ${
                        c.status === 'ACTIVE' ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'
                      }`}>
                        <span className={`inline-block h-1.5 w-1.5 rounded-full ${
                          c.status === 'ACTIVE' ? 'bg-emerald-500' : 'bg-red-500'
                        }`}></span>
                        {c.status === 'ACTIVE' ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td className="px-3 sm:px-6 py-3 sm:py-4">
                      <div className="relative flex justify-end">
                        <button
                          id={`action-btn-${c.id}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            setOpenMenuId(openMenuId === c.id ? null : c.id);
                          }}
                          className="inline-flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-600 shadow-sm transition-colors hover:bg-neutral-50 hover:text-neutral-900"
                        >
                          <svg className="h-3.5 w-3.5 sm:h-4 sm:w-4" viewBox="0 0 20 20" fill="currentColor">
                            <circle cx="10" cy="4" r="1.4" />
                            <circle cx="10" cy="10" r="1.4" />
                            <circle cx="10" cy="16" r="1.4" />
                          </svg>
                        </button>

                        {openMenuId === c.id && (
                          <ActionDropdown
                            categoryId={c.id}
                            categoryName={c.name}
                            onClose={() => setOpenMenuId(null)}
                            onEdit={() => router.push(`/admin/categories/edit/${c.id}`)}
                            onDelete={() => removeCategory(c.id)}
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

