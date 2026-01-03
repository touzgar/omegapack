'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { UploadButton } from '@uploadthing/react';
import type { OurFileRouter } from '@/app/api/uploadthing/core';
import Image from 'next/image';

type Category = { id: string; name: string };
type Product = {
  id: string;
  name: string;
  sku: string | null;
  description: string | null;
  price: number;
  stock: number;
  categoryId: string | null;
  status: 'ACTIVE' | 'INACTIVE' | 'DRAFT';
  image: string | null;
};

export default function EditProductPage() {
  const router = useRouter();
  const params = useParams();
  const productId = params.id as string;

  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Form fields
  const [name, setName] = useState('');
  const [sku, setSku] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [stock, setStock] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [status, setStatus] = useState<'ACTIVE' | 'INACTIVE' | 'DRAFT'>('ACTIVE');
  const [imageUrl, setImageUrl] = useState('');

  useEffect(() => {
    async function loadData() {
      setLoading(true);
      try {
        const [catsRes, prodRes] = await Promise.all([
          fetch('/api/admin/categories'),
          fetch(`/api/admin/products/${productId}`),
        ]);

        const catsData = await catsRes.json();
        const prodData = await prodRes.json();

        setCategories(catsData.categories);

        if (prodData.product) {
          const p: Product = prodData.product;
          setName(p.name);
          setSku(p.sku || '');
          setDescription(p.description || '');
          setPrice(p.price.toString());
          setStock(p.stock.toString());
          setCategoryId(p.categoryId || '');
          setStatus(p.status);
          setImageUrl(p.image || '');
        }
      } catch (error) {
        console.error('Error loading product:', error);
        alert('Failed to load product');
      }
      setLoading(false);
    }
    loadData();
  }, [productId]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name || !price) {
      alert('Please fill in required fields (Name and Price)');
      return;
    }

    setSaving(true);
    try {
      const res = await fetch(`/api/admin/products/${productId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          sku: sku || undefined,
          description: description || undefined,
          price: Number(price),
          stock: Number(stock || 0),
          categoryId: categoryId || undefined,
          status,
          image: imageUrl || undefined,
        }),
      });

      if (res.ok) {
        router.push('/admin/products');
      } else {
        const error = await res.json();
        alert(error.error || 'Failed to update product');
      }
    } catch (error) {
      console.error('Error updating product:', error);
      alert('Failed to update product');
    }
    setSaving(false);
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-emerald-200 border-t-emerald-600" />
          <p className="mt-4 text-sm text-neutral-500">Loading product...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-neutral-900">Edit Product</h1>
          <p className="mt-1 text-sm text-neutral-600">Update product information</p>
        </div>
        <button
          onClick={() => router.push('/admin/products')}
          className="rounded-xl border border-neutral-300 bg-white px-4 py-2 text-sm font-semibold text-neutral-700 shadow-sm transition-all hover:bg-neutral-50 hover:shadow-md"
        >
          ← Back to Products
        </button>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="rounded-2xl border border-neutral-200/60 bg-white p-8 shadow-lg">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Product Name */}
            <div className="lg:col-span-2">
              <label className="mb-2 block text-sm font-semibold text-neutral-700">
                Product Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Glass Bottle 500ml"
                className="w-full rounded-xl border border-neutral-300 bg-white px-4 py-3 text-neutral-900 placeholder-neutral-400 shadow-sm transition-all focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                required
              />
            </div>

            {/* SKU */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-neutral-700">SKU</label>
              <input
                type="text"
                value={sku}
                onChange={(e) => setSku(e.target.value)}
                placeholder="e.g., GB-500-001"
                className="w-full rounded-xl border border-neutral-300 bg-white px-4 py-3 text-neutral-900 placeholder-neutral-400 shadow-sm transition-all focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
              />
            </div>

            {/* Price */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-neutral-700">
                Price (€) <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                step="0.01"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="0.00"
                className="w-full rounded-xl border border-neutral-300 bg-white px-4 py-3 text-neutral-900 placeholder-neutral-400 shadow-sm transition-all focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                required
              />
            </div>

            {/* Stock */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-neutral-700">Stock Quantity</label>
              <input
                type="number"
                value={stock}
                onChange={(e) => setStock(e.target.value)}
                placeholder="0"
                className="w-full rounded-xl border border-neutral-300 bg-white px-4 py-3 text-neutral-900 placeholder-neutral-400 shadow-sm transition-all focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
              />
            </div>

            {/* Category */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-neutral-700">Category</label>
              <select
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                className="w-full rounded-xl border border-neutral-300 bg-white px-4 py-3 text-neutral-900 shadow-sm transition-all focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
              >
                <option value="">Select a category</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Status */}
            <div className="lg:col-span-2">
              <label className="mb-2 block text-sm font-semibold text-neutral-700">Status</label>
              <div className="flex gap-4">
                <label className="flex cursor-pointer items-center gap-2">
                  <input
                    type="radio"
                    name="status"
                    value="ACTIVE"
                    checked={status === 'ACTIVE'}
                    onChange={(e) => setStatus(e.target.value as 'ACTIVE')}
                    className="h-4 w-4 border-neutral-300 text-emerald-600 focus:ring-emerald-500"
                  />
                  <span className="flex items-center gap-1.5 text-sm font-medium text-neutral-700">
                    <span className="inline-block h-2 w-2 rounded-full bg-emerald-500"></span>
                    Active
                  </span>
                </label>
                <label className="flex cursor-pointer items-center gap-2">
                  <input
                    type="radio"
                    name="status"
                    value="INACTIVE"
                    checked={status === 'INACTIVE'}
                    onChange={(e) => setStatus(e.target.value as 'INACTIVE')}
                    className="h-4 w-4 border-neutral-300 text-red-600 focus:ring-red-500"
                  />
                  <span className="flex items-center gap-1.5 text-sm font-medium text-neutral-700">
                    <span className="inline-block h-2 w-2 rounded-full bg-red-500"></span>
                    Inactive
                  </span>
                </label>
                <label className="flex cursor-pointer items-center gap-2">
                  <input
                    type="radio"
                    name="status"
                    value="DRAFT"
                    checked={status === 'DRAFT'}
                    onChange={(e) => setStatus(e.target.value as 'DRAFT')}
                    className="h-4 w-4 border-neutral-300 text-amber-600 focus:ring-amber-500"
                  />
                  <span className="flex items-center gap-1.5 text-sm font-medium text-neutral-700">
                    <span className="inline-block h-2 w-2 rounded-full bg-amber-500"></span>
                    Draft
                  </span>
                </label>
              </div>
            </div>

            {/* Description */}
            <div className="lg:col-span-2">
              <label className="mb-2 block text-sm font-semibold text-neutral-700">Description</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Enter product description..."
                rows={4}
                className="w-full rounded-xl border border-neutral-300 bg-white px-4 py-3 text-neutral-900 placeholder-neutral-400 shadow-sm transition-all focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
              />
            </div>

            {/* Image Upload */}
            <div className="lg:col-span-2">
              <label className="mb-2 block text-sm font-semibold text-neutral-700">Product Image</label>
              <div className="rounded-xl border-2 border-dashed border-neutral-300 bg-neutral-50 p-8">
                {imageUrl ? (
                  <div className="space-y-4">
                    <div className="relative mx-auto h-64 w-64 overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-lg">
                      <Image
                        src={imageUrl}
                        alt="Product preview"
                        fill
                        className="object-contain"
                      />
                    </div>
                    <div className="flex justify-center gap-3">
                      <button
                        type="button"
                        onClick={() => setImageUrl('')}
                        className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white shadow-md transition-all hover:bg-red-700 hover:shadow-lg"
                      >
                        Remove Image
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="text-center">
                    <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100">
                      <svg className="h-8 w-8 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <p className="mb-4 text-sm font-medium text-neutral-700">Upload product image</p>
                    <UploadButton<OurFileRouter, "productImage">
                      endpoint="productImage"
                      onClientUploadComplete={(res) => {
                        if (res && res[0]) {
                          setImageUrl(res[0].url);
                        }
                      }}
                      onUploadError={(error: Error) => {
                        alert(`Upload failed: ${error.message}`);
                      }}
                      appearance={{
                        button: "rounded-lg bg-gradient-to-r from-emerald-600 to-teal-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg transition-all hover:shadow-xl",
                        allowedContent: "text-xs text-neutral-500 mt-2",
                      }}
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <div className="flex justify-end gap-4">
          <button
            type="button"
            onClick={() => router.push('/admin/products')}
            className="rounded-xl border border-neutral-300 bg-white px-6 py-3 text-sm font-semibold text-neutral-700 shadow-sm transition-all hover:bg-neutral-50 hover:shadow-md"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={saving || !name || !price}
            className="rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 px-8 py-3 text-sm font-semibold text-white shadow-lg transition-all hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-50"
          >
            {saving ? (
              <span className="flex items-center gap-2">
                <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Updating...
              </span>
            ) : (
              'Update Product'
            )}
          </button>
        </div>
      </form>
    </div>
  );
}

