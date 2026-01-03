'use client';

import { useEffect, useState, useMemo, useRef } from 'react';

type User = {
  id: string;
  name: string | null;
  email: string | null;
  emailVerified: Date | null;
  role: 'USER' | 'ADMIN';
  createdAt: string;
  accounts: { provider: string }[];
};

type FilterType = 'all' | 'active' | 'disabled' | 'verified' | 'google';

function ActionsMenu({ user, onAction }: { user: User; onAction: (action: string, userId: string) => void }) {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const isAdmin = user.role === 'ADMIN';
  const isVerified = user.emailVerified !== null;

  return (
    <div className="relative" ref={menuRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="rounded-lg p-2 text-neutral-400 transition-colors hover:bg-neutral-100 hover:text-neutral-600"
      >
        <span className="text-lg">⋯</span>
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full z-[9999] mt-2 w-56 overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-2xl">
          <div className="border-b border-neutral-200 bg-neutral-50 px-4 py-2">
            <div className="text-xs font-bold text-neutral-900">Actions</div>
          </div>
          <div className="py-1">
            <button
              onClick={() => {
                onAction('view', user.id);
                setIsOpen(false);
              }}
              className="flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm text-neutral-700 transition-colors hover:bg-neutral-50"
            >
              <span className="text-base">👁️</span>
              <span>View Details</span>
            </button>

            <button
              onClick={() => {
                onAction('disable', user.id);
                setIsOpen(false);
              }}
              className="flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm text-neutral-700 transition-colors hover:bg-neutral-50"
            >
              <span className="text-base">🚫</span>
              <span>Disable User</span>
            </button>

            {isVerified && (
              <button
                onClick={() => {
                  onAction('removeVerification', user.id);
                  setIsOpen(false);
                }}
                className="flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm text-neutral-700 transition-colors hover:bg-neutral-50"
              >
                <span className="text-base">🔓</span>
                <span>Remove Verification</span>
              </button>
            )}

            {isAdmin && (
              <button
                onClick={() => {
                  onAction('removeAdmin', user.id);
                  setIsOpen(false);
                }}
                className="flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm text-red-600 transition-colors hover:bg-red-50"
              >
                <span className="text-base">👤</span>
                <span>Remove Admin</span>
              </button>
            )}

            <button
              onClick={() => {
                onAction('delete', user.id);
                setIsOpen(false);
              }}
              className="flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm text-red-600 transition-colors hover:bg-red-50"
            >
              <span className="text-base">🗑️</span>
              <span>Delete User</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function AdminUsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const itemsPerPage = 10;

  async function load() {
    try {
      setLoading(true);
      const res = await fetch('/api/admin/users');
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || 'Erreur');
      setUsers(data.users);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : 'Erreur inconnue');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, []);

  async function setRole(id: string, role: 'USER' | 'ADMIN') {
    const res = await fetch('/api/admin/users/role', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id, role }) });
    if (res.ok) load();
  }

  async function handleAction(action: string, userId: string) {
    const user = users.find(u => u.id === userId);
    if (!user) return;

    switch (action) {
      case 'view':
        setSelectedUser(user);
        setShowDetailsModal(true);
        break;

      case 'disable':
        if (confirm(`Are you sure you want to disable ${user.email}?`)) {
          // TODO: Implement disable user API
          alert('Disable user functionality - to be implemented');
        }
        break;

      case 'removeVerification':
        if (confirm(`Remove email verification for ${user.email}?`)) {
          const res = await fetch('/api/admin/users/verification', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ id: userId, verified: false })
          });
          if (res.ok) load();
        }
        break;

      case 'removeAdmin':
        if (confirm(`Remove admin privileges from ${user.email}?`)) {
          await setRole(userId, 'USER');
        }
        break;

      case 'delete':
        if (confirm(`⚠️ DELETE USER: ${user.email}?\n\nThis action cannot be undone!`)) {
          const res = await fetch('/api/admin/users/delete', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ id: userId })
          });
          if (res.ok) {
            load();
            alert('User deleted successfully');
          } else {
            alert('Failed to delete user');
          }
        }
        break;
    }
  }

  // Statistics calculations
  const stats = useMemo(() => {
    const total = users.length;
    const active = users.filter(u => u.role === 'USER' || u.role === 'ADMIN').length;
    const verified = users.filter(u => u.emailVerified !== null).length;
    const thisMonth = users.filter(u => {
      const created = new Date(u.createdAt);
      const now = new Date();
      return created.getMonth() === now.getMonth() && created.getFullYear() === now.getFullYear();
    }).length;
    const emailAuth = users.filter(u => !u.accounts || u.accounts.length === 0 || u.accounts.every(a => a.provider === 'credentials')).length;
    const googleAuth = users.filter(u => u.accounts && u.accounts.some(a => a.provider === 'google')).length;
    const unverified = total - verified;

    return { total, active, verified, thisMonth, emailAuth, googleAuth, unverified };
  }, [users]);

  // Filtered users
  const filteredUsers = useMemo(() => {
    let filtered = users;

    // Apply search
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(u =>
        u.name?.toLowerCase().includes(query) ||
        u.email?.toLowerCase().includes(query)
      );
    }

    // Apply filter
    if (activeFilter === 'active') {
      filtered = filtered.filter(u => u.role === 'USER' || u.role === 'ADMIN');
    } else if (activeFilter === 'verified') {
      filtered = filtered.filter(u => u.emailVerified !== null);
    } else if (activeFilter === 'google') {
      filtered = filtered.filter(u => u.accounts && u.accounts.some(a => a.provider === 'google'));
    }

    return filtered;
  }, [users, searchQuery, activeFilter]);

  // Pagination
  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);
  const paginatedUsers = filteredUsers.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  // Export CSV
  function exportCSV() {
    const headers = ['Name', 'Email', 'Role', 'Auth Provider', 'Verification', 'Status', 'Joined'];
    const rows = filteredUsers.map(u => [
      u.name || '-',
      u.email || '-',
      u.role,
      u.accounts && u.accounts.some(a => a.provider === 'google') ? 'Google' : 'Email',
      u.emailVerified ? 'Verified' : 'Unverified',
      'Active',
      new Date(u.createdAt).toLocaleDateString('fr-FR')
    ]);

    const csv = [headers, ...rows].map(row => row.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `users-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  }

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-0">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900">Customers</h1>
          <p className="mt-1 text-xs sm:text-sm text-neutral-600">Manage and view all registered customers ({stats.total} total)</p>
        </div>
        <div className="flex gap-2 sm:gap-3">
          <button
            onClick={exportCSV}
            className="flex items-center gap-2 rounded-lg sm:rounded-xl border border-neutral-300 bg-white px-3 sm:px-4 py-2 sm:py-2.5 text-xs sm:text-sm font-semibold text-neutral-700 shadow-sm transition-all hover:bg-neutral-50 hover:shadow"
          >
            <span>📥</span>
            <span className="hidden sm:inline">Export CSV</span>
            <span className="sm:hidden">Export</span>
          </button>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Customers"
          value={stats.total}
          subtitle={`${stats.thisMonth} new this week`}
          icon=""
          gradient="from-blue-500 to-cyan-500"
        />
        <StatCard
          title="Active Customers"
          value={stats.active}
          subtitle={`${Math.round((stats.active / stats.total) * 100)}% of total customers`}
          icon=""
          gradient="from-yellow-400 to-yellow-600"
        />
        <StatCard
          title="Verified Emails"
          value={stats.verified}
          subtitle={`${Math.round((stats.verified / stats.total) * 100)}% verification rate`}
          icon=""
          gradient="from-violet-500 to-purple-500"
        />
        <StatCard
          title="New This Month"
          value={stats.thisMonth}
          subtitle={`0 in the last 7 days`}
          icon=""
          gradient="from-yellow-400 to-yellow-600"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-2">
        {/* Customer Status Distribution */}
        <div className="overflow-hidden rounded-xl sm:rounded-2xl border border-neutral-200/60 bg-white/80 shadow-lg backdrop-blur">
          <div className="border-b border-neutral-200/60 bg-gradient-to-r from-neutral-50 to-white px-4 sm:px-6 py-3 sm:py-4">
            <h3 className="text-xs sm:text-sm font-bold text-neutral-900">⚡ Customer Status Distribution</h3>
            <p className="text-xs text-neutral-600">Active vs Inactive customers breakdown</p>
          </div>
          <div className="p-6 space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-emerald-500"></div>
                  <span className="text-sm font-medium text-neutral-700">Active</span>
                </div>
                <span className="text-sm font-bold text-neutral-900">{stats.active}</span>
              </div>
              <div className="h-2 w-full rounded-full bg-neutral-100">
                <div className="h-2 rounded-full bg-emerald-500" style={{ width: `${(stats.active / stats.total) * 100}%` }}></div>
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-red-500"></div>
                  <span className="text-sm font-medium text-neutral-700">Inactive</span>
                </div>
                <span className="text-sm font-bold text-neutral-900">0</span>
              </div>
              <div className="h-2 w-full rounded-full bg-neutral-100">
                <div className="h-2 rounded-full bg-red-500" style={{ width: '0%' }}></div>
              </div>
            </div>
          </div>
        </div>

        {/* Email Verification Status */}
        <div className="overflow-hidden rounded-2xl border border-neutral-200/60 bg-white/80 shadow-lg backdrop-blur">
          <div className="border-b border-neutral-200/60 bg-gradient-to-r from-neutral-50 to-white px-6 py-4">
            <h3 className="text-sm font-bold text-neutral-900">📧 Email Verification Status</h3>
            <p className="text-xs text-neutral-600">Verified vs Unverified email addresses</p>
          </div>
          <div className="p-6 space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-blue-500"></div>
                  <span className="text-sm font-medium text-neutral-700">Verified</span>
                </div>
                <span className="text-sm font-bold text-neutral-900">{stats.verified}</span>
              </div>
              <div className="h-2 w-full rounded-full bg-neutral-100">
                <div className="h-2 rounded-full bg-blue-500" style={{ width: `${(stats.verified / stats.total) * 100}%` }}></div>
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-amber-500"></div>
                  <span className="text-sm font-medium text-neutral-700">Unverified</span>
                </div>
                <span className="text-sm font-bold text-neutral-900">{stats.unverified}</span>
              </div>
              <div className="h-2 w-full rounded-full bg-neutral-100">
                <div className="h-2 rounded-full bg-amber-500" style={{ width: `${(stats.unverified / stats.total) * 100}%` }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Authentication Methods */}
      <div className="overflow-hidden rounded-2xl border border-neutral-200/60 bg-white/80 shadow-lg backdrop-blur">
        <div className="border-b border-neutral-200/60 bg-gradient-to-r from-neutral-50 to-white px-6 py-4">
          <h3 className="text-sm font-bold text-neutral-900">🔐 Authentication Methods</h3>
          <p className="text-xs text-neutral-600">How customers are signing up and logging in</p>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-blue-500"></div>
                  <span className="text-sm font-medium text-neutral-700">Email/Password</span>
                </div>
                <span className="text-sm font-bold text-neutral-900">{stats.emailAuth}</span>
              </div>
              <div className="h-2 w-full rounded-full bg-neutral-100">
                <div className="h-2 rounded-full bg-blue-500" style={{ width: `${(stats.emailAuth / stats.total) * 100}%` }}></div>
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-red-500"></div>
                  <span className="text-sm font-medium text-neutral-700">Google OAuth</span>
                </div>
                <span className="text-sm font-bold text-neutral-900">{stats.googleAuth}</span>
              </div>
              <div className="h-2 w-full rounded-full bg-neutral-100">
                <div className="h-2 rounded-full bg-red-500" style={{ width: `${(stats.googleAuth / stats.total) * 100}%` }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Advanced Search and Filters */}
      <div className="overflow-hidden rounded-xl sm:rounded-2xl border border-neutral-200/60 bg-white/80 shadow-lg backdrop-blur">
        <div className="border-b border-neutral-200/60 bg-gradient-to-r from-neutral-50 to-white px-4 sm:px-6 py-3 sm:py-4">
          <h3 className="text-xs sm:text-sm font-bold text-neutral-900">🔍 Advanced Customer Search</h3>
        </div>
        <div className="p-4 sm:p-6">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {/* Search Input */}
            <div>
              <label className="mb-2 block text-xs font-semibold text-neutral-700">Search by Name or Email</label>
              <div className="relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="Enter customer name or email address..."
                  className="w-full rounded-lg sm:rounded-xl border border-neutral-300 bg-white px-3 sm:px-4 py-2 sm:py-2.5 pl-9 sm:pl-10 text-xs sm:text-sm outline-none transition-all focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                />
                <span className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 text-neutral-400">🔍</span>
              </div>
            </div>

            {/* Quick Filters */}
            <div>
              <label className="mb-2 block text-xs font-semibold text-neutral-700">Quick Filters</label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => setActiveFilter('active')}
                  className={`rounded-lg sm:rounded-xl border px-3 sm:px-4 py-2 sm:py-2.5 text-xs sm:text-sm font-semibold transition-all ${activeFilter === 'active' ? 'border-emerald-500 bg-emerald-50 text-emerald-700' : 'border-neutral-300 bg-white text-neutral-700 hover:bg-neutral-50'}`}
                >
                  Active
                </button>
                <button
                  onClick={() => setActiveFilter('disabled')}
                  className={`rounded-lg sm:rounded-xl border px-3 sm:px-4 py-2 sm:py-2.5 text-xs sm:text-sm font-semibold transition-all ${activeFilter === 'disabled' ? 'border-red-500 bg-red-50 text-red-700' : 'border-neutral-300 bg-white text-neutral-700 hover:bg-neutral-50'}`}
                >
                  Disabled
                </button>
                <button
                  onClick={() => setActiveFilter('verified')}
                  className={`rounded-lg sm:rounded-xl border px-3 sm:px-4 py-2 sm:py-2.5 text-xs sm:text-sm font-semibold transition-all ${activeFilter === 'verified' ? 'border-blue-500 bg-blue-50 text-blue-700' : 'border-neutral-300 bg-white text-neutral-700 hover:bg-neutral-50'}`}
                >
                  Verified
                </button>
                <button
                  onClick={() => setActiveFilter('google')}
                  className={`rounded-lg sm:rounded-xl border px-3 sm:px-4 py-2 sm:py-2.5 text-xs sm:text-sm font-semibold transition-all ${activeFilter === 'google' ? 'border-red-500 bg-red-50 text-red-700' : 'border-neutral-300 bg-white text-neutral-700 hover:bg-neutral-50'}`}
                >
                  Google
                </button>
              </div>
            </div>
          </div>
          {(searchQuery || activeFilter !== 'all') && (
            <div className="mt-4 flex items-center gap-2">
              <span className="text-xs text-neutral-600">Active filters:</span>
              {searchQuery && (
                <span className="inline-flex items-center gap-1 rounded-full bg-neutral-100 px-3 py-1 text-xs font-medium text-neutral-700">
                  Search: &quot;{searchQuery}&quot;
                  <button onClick={() => setSearchQuery('')} className="hover:text-neutral-900">×</button>
                </span>
              )}
              {activeFilter !== 'all' && (
                <span className="inline-flex items-center gap-1 rounded-full bg-neutral-100 px-3 py-1 text-xs font-medium text-neutral-700">
                  Filter: {activeFilter}
                  <button onClick={() => setActiveFilter('all')} className="hover:text-neutral-900">×</button>
                </span>
              )}
            </div>
          )}
        </div>
      </div>

      {error && (
        <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          ⚠️ {error}
        </div>
      )}

      {/* Users Table */}
      <div className="rounded-xl sm:rounded-2xl border border-neutral-200/60 bg-white/80 shadow-lg backdrop-blur">
        <div className="border-b border-neutral-200/60 bg-gradient-to-r from-neutral-50 to-white px-4 sm:px-6 py-3 sm:py-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base sm:text-lg font-bold text-neutral-900">Customer</h2>
              <p className="text-xs text-neutral-600">Showing {paginatedUsers.length} of {filteredUsers.length} customers</p>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="flex items-center justify-center p-8 sm:p-12">
            <div className="text-center">
              <div className="mx-auto h-10 w-10 sm:h-12 sm:w-12 animate-spin rounded-full border-4 border-emerald-200 border-t-emerald-600" />
              <p className="mt-4 text-xs sm:text-sm text-neutral-500">Loading customers...</p>
            </div>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead>
                  <tr className="border-b border-neutral-200/60 bg-neutral-50/50 text-left text-xs font-semibold uppercase tracking-wide text-neutral-600">
                    <th className="px-3 sm:px-6 py-2 sm:py-3">Customer</th>
                    <th className="px-3 sm:px-6 py-2 sm:py-3 hidden md:table-cell">Email</th>
                    <th className="px-3 sm:px-6 py-2 sm:py-3 hidden lg:table-cell">Role</th>
                    <th className="px-3 sm:px-6 py-2 sm:py-3 hidden xl:table-cell">Auth Provider</th>
                    <th className="px-3 sm:px-6 py-2 sm:py-3">Verification</th>
                    <th className="px-3 sm:px-6 py-2 sm:py-3 hidden sm:table-cell">Status</th>
                    <th className="px-3 sm:px-6 py-2 sm:py-3 hidden lg:table-cell">Joined</th>
                    <th className="px-3 sm:px-6 py-2 sm:py-3">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-200/60">
                  {paginatedUsers.map(u => {
                    const isGoogle = u.accounts && u.accounts.some(a => a.provider === 'google');
                    const isVerified = u.emailVerified !== null;
                    const initials = u.name ? u.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) : u.email?.[0]?.toUpperCase() || 'U';

                    return (
                      <tr key={u.id} className="transition-colors hover:bg-neutral-50/50">
                        <td className="px-3 sm:px-6 py-3 sm:py-4">
                          <div className="flex items-center gap-2 sm:gap-3">
                            <div className="flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 text-xs sm:text-sm font-bold text-white flex-shrink-0">
                              {initials}
                            </div>
                            <div className="min-w-0">
                              <div className="text-xs sm:text-sm font-medium text-neutral-900 truncate">{u.name || 'Unnamed'}</div>
                              <div className="text-xs text-neutral-500 truncate md:hidden">{u.email}</div>
                              <div className="text-xs text-neutral-500 truncate hidden md:block">{u.name ? u.email?.split('@')[0] : ''}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-3 sm:px-6 py-3 sm:py-4 hidden md:table-cell">
                          <div className="flex items-center gap-2">
                            <span className="text-xs sm:text-sm text-neutral-700">📧</span>
                            <span className="text-xs sm:text-sm text-neutral-700 truncate max-w-[200px]">{u.email || '-'}</span>
                          </div>
                        </td>
                        <td className="px-3 sm:px-6 py-3 sm:py-4 hidden lg:table-cell">
                          <span className={`inline-flex items-center rounded-full px-2 sm:px-3 py-0.5 sm:py-1 text-xs font-semibold whitespace-nowrap ${u.role === 'ADMIN' ? 'bg-blue-100 text-blue-700' : 'bg-neutral-100 text-neutral-700'}`}>
                            {u.role}
                          </span>
                        </td>
                        <td className="px-3 sm:px-6 py-3 sm:py-4 hidden xl:table-cell">
                          <span className={`inline-flex items-center gap-1 rounded-full px-2 sm:px-3 py-0.5 sm:py-1 text-xs font-semibold whitespace-nowrap ${isGoogle ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'}`}>
                            <span>{isGoogle ? '🔴' : '📧'}</span>
                            <span>{isGoogle ? 'Google' : 'Email'}</span>
                          </span>
                        </td>
                        <td className="px-3 sm:px-6 py-3 sm:py-4">
                          <span className={`inline-flex items-center gap-1 rounded-full px-2 sm:px-3 py-0.5 sm:py-1 text-xs font-semibold whitespace-nowrap ${isVerified ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                            <span>{isVerified ? '✅' : '⏳'}</span>
                            <span className="hidden sm:inline">{isVerified ? 'Verified' : 'Unverified'}</span>
                          </span>
                        </td>
                        <td className="px-3 sm:px-6 py-3 sm:py-4 hidden sm:table-cell">
                          <span className="inline-flex items-center gap-1 rounded-full bg-yellow-100 px-2 sm:px-3 py-0.5 sm:py-1 text-xs font-semibold text-yellow-700 whitespace-nowrap">
                            <span className="hidden sm:inline">Active</span>
                          </span>
                        </td>
                        <td className="px-3 sm:px-6 py-3 sm:py-4 hidden lg:table-cell">
                          <div className="flex items-center gap-2 text-xs sm:text-sm text-neutral-600 whitespace-nowrap">
                            <span>{new Date(u.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                          </div>
                        </td>
                        <td className="relative px-3 sm:px-6 py-3 sm:py-4">
                          <ActionsMenu user={u} onAction={handleAction} />
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="border-t border-neutral-200/60 bg-neutral-50/50 px-4 sm:px-6 py-3 sm:py-4">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-0">
                  <div className="text-xs sm:text-sm text-neutral-600 text-center sm:text-left">
                    Showing {((currentPage - 1) * itemsPerPage) + 1} to {Math.min(currentPage * itemsPerPage, filteredUsers.length)} of {filteredUsers.length} customers
                  </div>
                  <div className="flex items-center gap-1 sm:gap-2 flex-wrap justify-center">
                    <button
                      onClick={() => setCurrentPage(1)}
                      disabled={currentPage === 1}
                      className="hidden sm:inline-flex rounded-lg border border-neutral-300 bg-white px-3 py-1.5 text-sm font-medium text-neutral-700 transition-all hover:bg-neutral-50 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      First
                    </button>
                    <button
                      onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                      disabled={currentPage === 1}
                      className="rounded-lg border border-neutral-300 bg-white px-2 sm:px-3 py-1.5 text-xs sm:text-sm font-medium text-neutral-700 transition-all hover:bg-neutral-50 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <span className="hidden sm:inline">Previous</span>
                      <span className="sm:hidden">Prev</span>
                    </button>
                    <div className="flex items-center gap-1">
                      {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                        const page = i + 1;
                        return (
                          <button
                            key={page}
                            onClick={() => setCurrentPage(page)}
                            className={`h-7 w-7 sm:h-8 sm:w-8 rounded-lg text-xs sm:text-sm font-medium transition-all ${currentPage === page ? 'bg-emerald-600 text-white' : 'border border-neutral-300 bg-white text-neutral-700 hover:bg-neutral-50'}`}
                          >
                            {page}
                          </button>
                        );
                      })}
                    </div>
                    <button
                      onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                      disabled={currentPage === totalPages}
                      className="rounded-lg border border-neutral-300 bg-white px-2 sm:px-3 py-1.5 text-xs sm:text-sm font-medium text-neutral-700 transition-all hover:bg-neutral-50 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Next
                    </button>
                    <button
                      onClick={() => setCurrentPage(totalPages)}
                      disabled={currentPage === totalPages}
                      className="hidden sm:inline-flex rounded-lg border border-neutral-300 bg-white px-3 py-1.5 text-sm font-medium text-neutral-700 transition-all hover:bg-neutral-50 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Last
                    </button>
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {/* User Details Modal */}
      {showDetailsModal && selectedUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" onClick={() => setShowDetailsModal(false)}>
          <div className="w-full max-w-2xl overflow-hidden rounded-xl sm:rounded-2xl border border-neutral-200 bg-white shadow-2xl max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            <div className="border-b border-neutral-200 bg-gradient-to-r from-emerald-500 to-teal-500 px-4 sm:px-6 py-3 sm:py-4 sticky top-0 z-10">
              <div className="flex items-center justify-between">
                <h3 className="text-lg sm:text-xl font-bold text-white">User Details</h3>
                <button onClick={() => setShowDetailsModal(false)} className="text-white hover:text-neutral-200">
                  <span className="text-2xl">×</span>
                </button>
              </div>
            </div>
            <div className="p-4 sm:p-6">
              <div className="mb-4 sm:mb-6 flex flex-col sm:flex-row items-center sm:items-center gap-3 sm:gap-4">
                <div className="flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-full bg-gradient-to-br from-yellow-400 to-yellow-600 text-xl sm:text-2xl font-bold text-white flex-shrink-0">
                  {selectedUser.name ? selectedUser.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) : selectedUser.email?.[0]?.toUpperCase() || 'U'}
                </div>
                <div className="text-center sm:text-left min-w-0">
                  <div className="text-xl sm:text-2xl font-bold text-neutral-900 truncate">{selectedUser.name || 'Unnamed User'}</div>
                  <div className="text-xs sm:text-sm text-neutral-600 truncate">{selectedUser.email}</div>
                </div>
              </div>

              <div className="space-y-4">
                <DetailRow label="User ID" value={selectedUser.id} />
                <DetailRow label="Name" value={selectedUser.name || '-'} />
                <DetailRow label="Email" value={selectedUser.email || '-'} />
                <DetailRow
                  label="Role"
                  value={
                    <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${selectedUser.role === 'ADMIN' ? 'bg-blue-100 text-blue-700' : 'bg-neutral-100 text-neutral-700'}`}>
                      {selectedUser.role}
                    </span>
                  }
                />
                <DetailRow
                  label="Auth Provider"
                  value={
                    <span className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold ${selectedUser.accounts && selectedUser.accounts.some(a => a.provider === 'google') ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'}`}>
                      <span>{selectedUser.accounts && selectedUser.accounts.some(a => a.provider === 'google') ? '🔴' : '📧'}</span>
                      <span>{selectedUser.accounts && selectedUser.accounts.some(a => a.provider === 'google') ? 'Google' : 'Email/Password'}</span>
                    </span>
                  }
                />
                <DetailRow
                  label="Email Verified"
                  value={
                    <span className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold ${selectedUser.emailVerified ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                      <span>{selectedUser.emailVerified ? '✅' : '⏳'}</span>
                      <span>{selectedUser.emailVerified ? 'Verified' : 'Unverified'}</span>
                    </span>
                  }
                />
                <DetailRow
                  label="Verification Date"
                  value={selectedUser.emailVerified ? new Date(selectedUser.emailVerified).toLocaleString('en-US', { dateStyle: 'long', timeStyle: 'short' }) : '-'}
                />
                <DetailRow
                  label="Account Created"
                  value={new Date(selectedUser.createdAt).toLocaleString('en-US', { dateStyle: 'long', timeStyle: 'short' })}
                />
                <DetailRow
                  label="Status"
                  value={
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
                      <span>✅</span>
                      <span>Active</span>
                    </span>
                  }
                />
              </div>

              <div className="mt-4 sm:mt-6 flex flex-col sm:flex-row justify-end gap-2 sm:gap-3">
                <button
                  onClick={() => setShowDetailsModal(false)}
                  className="rounded-lg sm:rounded-xl border border-neutral-300 bg-white px-4 sm:px-6 py-2 sm:py-2.5 text-xs sm:text-sm font-semibold text-neutral-700 transition-all hover:bg-neutral-50"
                >
                  Close
                </button>
                {selectedUser.role !== 'ADMIN' && (
                  <button
                    onClick={() => {
                      setRole(selectedUser.id, 'ADMIN');
                      setShowDetailsModal(false);
                    }}
                    className="rounded-lg sm:rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 px-4 sm:px-6 py-2 sm:py-2.5 text-xs sm:text-sm font-semibold text-white shadow-lg shadow-emerald-500/30 transition-all hover:shadow-xl"
                  >
                    Promote to Admin
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function DetailRow({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-neutral-100 pb-2 sm:pb-3 gap-1 sm:gap-0">
      <div className="text-xs sm:text-sm font-semibold text-neutral-600">{label}</div>
      <div className="text-xs sm:text-sm text-neutral-900 break-words">{value}</div>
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


