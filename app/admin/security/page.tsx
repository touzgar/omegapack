'use client';

import { useEffect, useState, useMemo } from 'react';

type Session = {
  id: string;
  userId: string;
  sessionToken: string;
  expires: string;
  user: {
    name: string | null;
    email: string | null;
    image: string | null;
  };
};

type LoginAttempt = {
  id: string;
  email: string;
  success: boolean;
  provider: string;
  ipAddress: string;
  userAgent: string;
  timestamp: string;
};

type SecurityEvent = {
  id: string;
  type: 'LOGIN' | 'LOGOUT' | 'PASSWORD_CHANGE' | 'ROLE_CHANGE' | 'ACCOUNT_CREATED' | 'FAILED_LOGIN';
  userId: string | null;
  email: string;
  description: string;
  ipAddress: string;
  timestamp: string;
};

export default function SecurityPage() {
  const [sessions, setSessions] = useState<Session[]>([]);
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [loginAttempts, setLoginAttempts] = useState<LoginAttempt[]>([]);
  const [securityEvents, setSecurityEvents] = useState<SecurityEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'overview' | 'sessions' | 'events' | 'settings'>('overview');
  const [searchTerm, setSearchTerm] = useState('');
  const [timeFilter, setTimeFilter] = useState<'24h' | '7d' | '30d' | 'all'>('7d');

  useEffect(() => {
    loadSecurityData();
  }, []);

  async function loadSecurityData() {
    setLoading(true);
    try {
      const [sessionsRes, eventsRes] = await Promise.all([
        fetch('/api/admin/security/sessions'),
        fetch('/api/admin/security/events'),
      ]);

      if (sessionsRes.ok) {
        const data = await sessionsRes.json();
        setSessions(data.sessions || []);
      }

      if (eventsRes.ok) {
        const data = await eventsRes.json();
        setSecurityEvents(data.events || []);
      }
    } catch (error) {
      console.error('Error loading security data:', error);
    } finally {
      setLoading(false);
    }
  }

  async function revokeSession(sessionId: string) {
    if (!confirm('Are you sure you want to revoke this session?')) return;

    try {
      const res = await fetch('/api/admin/security/sessions', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionId }),
      });

      if (res.ok) {
        loadSecurityData();
      }
    } catch (error) {
      console.error('Error revoking session:', error);
    }
  }

  const stats = useMemo(() => {
    const now = new Date();
    const activeSessions = sessions.filter(s => new Date(s.expires) > now).length;
    const expiredSessions = sessions.filter(s => new Date(s.expires) <= now).length;
    const recentEvents = securityEvents.filter(e => {
      const eventDate = new Date(e.timestamp);
      const daysDiff = (now.getTime() - eventDate.getTime()) / (1000 * 60 * 60 * 24);
      return daysDiff <= 7;
    }).length;
    const failedLogins = securityEvents.filter(e => e.type === 'FAILED_LOGIN').length;

    return { activeSessions, expiredSessions, recentEvents, failedLogins };
  }, [sessions, securityEvents]);

  const filteredEvents = useMemo(() => {
    let filtered = securityEvents;

    // Time filter
    if (timeFilter !== 'all') {
      const now = new Date();
      const hours = timeFilter === '24h' ? 24 : timeFilter === '7d' ? 168 : 720;
      filtered = filtered.filter(e => {
        const eventDate = new Date(e.timestamp);
        const hoursDiff = (now.getTime() - eventDate.getTime()) / (1000 * 60 * 60);
        return hoursDiff <= hours;
      });
    }

    // Search filter
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(e =>
        e.email.toLowerCase().includes(term) ||
        e.description.toLowerCase().includes(term) ||
        e.ipAddress.toLowerCase().includes(term)
      );
    }

    return filtered;
  }, [securityEvents, searchTerm, timeFilter]);

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-0">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900">🔒 Security Center</h1>
          <p className="mt-1 text-xs sm:text-sm text-neutral-600">Monitor and manage security across your platform</p>
        </div>
        <button
          onClick={loadSecurityData}
          className="rounded-lg sm:rounded-xl px-4 sm:px-5 py-2 sm:py-2.5 text-xs sm:text-sm font-semibold text-white shadow-lg transition-all hover:shadow-xl"
          style={{ background: 'linear-gradient(to right, #2563EB, #1D4ED8)', boxShadow: '0 10px 25px rgba(37,99,235,0.3)' }}
          onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 15px 35px rgba(37,99,235,0.4)'}
          onMouseLeave={(e) => e.currentTarget.style.boxShadow = '0 10px 25px rgba(37,99,235,0.3)'}
        >
          🔄 Refresh
        </button>
      </div>

      {/* Statistics Cards */}
      <div className="grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Active Sessions"
          value={stats.activeSessions}
          icon=""
          gradient="from-yellow-400 to-yellow-600"
          description="Currently active"
        />
        <StatCard
          title="Expired Sessions"
          value={stats.expiredSessions}
          icon=""
          gradient="from-yellow-400 to-yellow-600"
          description="Need cleanup"
        />
        <StatCard
          title="Recent Events"
          value={stats.recentEvents}
          icon=""
          gradient="from-yellow-400 to-yellow-600"
          description="Last 7 days"
        />
        <StatCard
          title="Failed Logins"
          value={stats.failedLogins}
          icon=""
          gradient="from-yellow-400 to-yellow-600"
          description="All time"
        />
      </div>

      {/* Tabs */}
      <div className="flex gap-2 overflow-x-auto rounded-2xl border border-neutral-200/60 bg-white/80 p-2 shadow-lg backdrop-blur">
        <TabButton
          active={activeTab === 'overview'}
          onClick={() => setActiveTab('overview')}
          icon="📊"
          label="Overview"
        />
        <TabButton
          active={activeTab === 'sessions'}
          onClick={() => setActiveTab('sessions')}
          icon="🔑"
          label="Active Sessions"
        />
        <TabButton
          active={activeTab === 'events'}
          onClick={() => setActiveTab('events')}
          icon="📜"
          label="Security Events"
        />
        <TabButton
          active={activeTab === 'settings'}
          onClick={() => setActiveTab('settings')}
          icon="⚙️"
          label="Settings"
        />
      </div>

      {/* Content */}
      {loading ? (
        <div className="flex items-center justify-center rounded-3xl border border-neutral-200/60 bg-white/80 p-24 shadow-xl backdrop-blur">
          <div className="text-center">
            <div className="mx-auto h-16 w-16 animate-spin rounded-full border-4" style={{ borderColor: '#2563EB40', borderTopColor: '#2563EB' }} />
            <p className="mt-4 text-sm font-medium text-neutral-600">Loading security data...</p>
          </div>
        </div>
      ) : (
        <>
          {activeTab === 'overview' && <OverviewTab stats={stats} sessions={sessions} events={securityEvents} />}
          {activeTab === 'sessions' && <SessionsTab sessions={sessions} onRevoke={revokeSession} />}
          {activeTab === 'events' && (
            <EventsTab
              events={filteredEvents}
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
              timeFilter={timeFilter}
              setTimeFilter={setTimeFilter}
            />
          )}
          {activeTab === 'settings' && <SettingsTab />}
        </>
      )}
    </div>
  );
}

function StatCard({ title, value, icon, gradient, description }: { title: string; value: number; icon: string; gradient: string; description: string }) {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-neutral-200/60 bg-white/80 p-6 shadow-lg backdrop-blur transition-all hover:shadow-xl">
      <div className={`absolute -right-8 -top-8 h-32 w-32 rounded-full bg-gradient-to-br ${gradient} opacity-10 blur-2xl transition-all group-hover:opacity-20`} />
      <div className="relative">
        <div className="flex items-center justify-between">
          <div className="text-3xl">{icon}</div>
          <div className={`rounded-xl bg-gradient-to-br ${gradient} px-3 py-1 text-xs font-bold text-white shadow-lg`}>
            {value}
          </div>
        </div>
        <h3 className="mt-4 text-sm font-semibold text-neutral-600">{title}</h3>
        <p className="mt-1 text-xs text-neutral-500">{description}</p>
      </div>
    </div>
  );
}

function TabButton({ active, onClick, icon, label }: { active: boolean; onClick: () => void; icon: string; label: string }) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold transition-all ${
        active
          ? 'text-white shadow-lg'
          : 'text-neutral-600 hover:bg-neutral-100'
      }`}
      style={active ? { background: 'linear-gradient(to right, #2563EB, #1D4ED8)', boxShadow: '0 10px 25px rgba(37,99,235,0.3)' } : {}}
    >
      <span>{icon}</span>
      <span>{label}</span>
    </button>
  );
}

function OverviewTab({ stats, sessions, events }: { stats: { activeSessions: number; expiredSessions: number; recentEvents: number; failedLogins: number }; sessions: Session[]; events: SecurityEvent[] }) {
  const recentEvents = events.slice(0, 5);
  const activeSessions = sessions.filter(s => new Date(s.expires) > new Date()).slice(0, 5);

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* Recent Security Events */}
      <div className="rounded-3xl border border-neutral-200/60 bg-white/80 p-6 shadow-xl backdrop-blur">
        <h3 className="mb-4 text-lg font-bold text-neutral-900">🔔 Recent Security Events</h3>
        <div className="space-y-3">
          {recentEvents.length === 0 ? (
            <p className="py-8 text-center text-sm text-neutral-500">No recent events</p>
          ) : (
            recentEvents.map(event => (
              <div key={event.id} className="flex items-start gap-3 rounded-xl border border-neutral-200 bg-neutral-50/50 p-3">
                <div className="text-2xl">{getEventIcon(event.type)}</div>
                <div className="flex-1">
                  <div className="text-sm font-semibold text-neutral-900">{event.description}</div>
                  <div className="mt-1 text-xs text-neutral-600">{event.email}</div>
                  <div className="mt-1 text-xs text-neutral-500">{new Date(event.timestamp).toLocaleString()}</div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Active Sessions */}
      <div className="rounded-3xl border border-neutral-200/60 bg-white/80 p-6 shadow-xl backdrop-blur">
        <h3 className="mb-4 text-lg font-bold text-neutral-900">🔑 Active Sessions</h3>
        <div className="space-y-3">
          {activeSessions.length === 0 ? (
            <p className="py-8 text-center text-sm text-neutral-500">No active sessions</p>
          ) : (
            activeSessions.map(session => (
              <div key={session.id} className="flex items-center gap-3 rounded-xl border border-neutral-200 bg-neutral-50/50 p-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full text-white font-bold" style={{ background: 'linear-gradient(135deg, #2563EB, #1D4ED8)' }}>
                  {session.user.name?.[0]?.toUpperCase() || '?'}
                </div>
                <div className="flex-1">
                  <div className="text-sm font-semibold text-neutral-900">{session.user.name || 'Unknown'}</div>
                  <div className="text-xs text-neutral-600">{session.user.email}</div>
                </div>
                <div className="text-xs text-neutral-500">
                  Expires: {new Date(session.expires).toLocaleDateString()}
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Session Activity Chart - Yellow Theme */}
      <div className="rounded-3xl border-2 p-6 shadow-xl backdrop-blur animate-glow-pulse" style={{ borderColor: '#2563EB40', background: 'linear-gradient(to bottom right, rgba(37,99,235,0.05), rgba(29,78,216,0.05))' }}>
        <h3 className="mb-4 text-lg font-bold text-neutral-900">📊 Session Activity</h3>
        <div className="flex items-center justify-center py-8">
          <div className="relative">
            <svg className="h-40 w-40 -rotate-90 transform">
              <circle cx="80" cy="80" r="70" stroke="#e5e7eb" strokeWidth="12" fill="none" />
              <circle
                cx="80"
                cy="80"
                r="70"
                stroke="url(#gradient)"
                strokeWidth="12"
                fill="none"
                strokeDasharray={`${(stats.activeSessions / (stats.activeSessions + stats.expiredSessions || 1)) * 440} 440`}
                strokeLinecap="round"
              />
              <defs>
                <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#8b5cf6" />
                  <stop offset="100%" stopColor="#a855f7" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="text-4xl font-bold text-violet-600">{stats.activeSessions}</div>
                <div className="text-xs text-neutral-600">Active</div>
              </div>
            </div>
          </div>
        </div>
        <div className="space-y-2 text-sm">
          <div className="flex items-center justify-between">
            <span className="text-neutral-600">Active Sessions</span>
            <span className="font-semibold text-emerald-600">{stats.activeSessions}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-neutral-600">Expired Sessions</span>
            <span className="font-semibold text-red-600">{stats.expiredSessions}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-neutral-600">Total Sessions</span>
            <span className="font-semibold text-neutral-900">{stats.activeSessions + stats.expiredSessions}</span>
          </div>
        </div>
      </div>

      {/* Failed Login Attempts - Yellow Theme */}
      <div className="rounded-3xl border-2 p-6 shadow-xl backdrop-blur animate-glow-pulse" style={{ borderColor: '#2563EB40', background: 'linear-gradient(to bottom right, rgba(37,99,235,0.05), rgba(29,78,216,0.05))' }}>
        <h3 className="mb-4 text-lg font-bold text-neutral-900">🚨 Failed Login Attempts</h3>
        <div className="flex items-center justify-center py-8">
          <div className="text-center">
            <div className="text-6xl font-bold text-red-600">{stats.failedLogins}</div>
            <div className="mt-2 text-sm text-neutral-600">Total Failed Attempts</div>
          </div>
        </div>
        <div className="space-y-2 text-sm">
          <div className="flex items-center justify-between rounded-xl border-2 bg-white p-3" style={{ borderColor: '#2563EB40' }}>
            <span className="text-neutral-600">Security Status</span>
            <span className={`font-semibold ${stats.failedLogins > 10 ? 'text-red-600' : stats.failedLogins > 5 ? 'text-yellow-600' : 'text-green-600'}`}>
              {stats.failedLogins > 10 ? 'High Risk' : stats.failedLogins > 5 ? 'Medium Risk' : 'Low Risk'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
function getEventIcon(_type: string) {
  // Return empty string - no icons
  return '';
}

function SessionsTab({ sessions, onRevoke }: { sessions: Session[]; onRevoke: (id: string) => void }) {
  const now = new Date();
  const activeSessions = sessions.filter(s => new Date(s.expires) > now);
  const expiredSessions = sessions.filter(s => new Date(s.expires) <= now);

  return (
    <div className="space-y-6">
      {/* Active Sessions */}
      <div className="rounded-3xl border border-neutral-200/60 bg-white/80 p-6 shadow-xl backdrop-blur">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-neutral-900">Active Sessions</h3>
            <p className="text-sm text-neutral-600">{activeSessions.length} active sessions</p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="border-b border-neutral-200/60 bg-neutral-50/50 text-left text-xs font-semibold uppercase tracking-wide text-neutral-600">
                <th className="px-6 py-3">User</th>
                <th className="px-6 py-3">Session Token</th>
                <th className="px-6 py-3">Expires</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200/60">
              {activeSessions.map(session => (
                <tr key={session.id} className="transition-colors hover:bg-neutral-50/50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full text-white font-bold" style={{ background: 'linear-gradient(135deg, #2563EB, #1D4ED8)' }}>
                        {session.user.name?.[0]?.toUpperCase() || '?'}
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-neutral-900">{session.user.name || 'Unknown'}</div>
                        <div className="text-xs text-neutral-600">{session.user.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <code className="rounded bg-neutral-100 px-2 py-1 text-xs font-mono text-neutral-700">
                      {session.sessionToken.substring(0, 20)}...
                    </code>
                  </td>
                  <td className="px-6 py-4 text-sm text-neutral-600">
                    {new Date(session.expires).toLocaleString()}
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
                      <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
                      Active
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <button
                      onClick={() => onRevoke(session.id)}
                      className="rounded-lg bg-red-600 px-3 py-1.5 text-xs font-semibold text-white transition-all hover:bg-red-700"
                    >
                      Revoke
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {activeSessions.length === 0 && (
            <div className="py-12 text-center text-sm text-neutral-500">No active sessions</div>
          )}
        </div>
      </div>

      {/* Expired Sessions */}
      {expiredSessions.length > 0 && (
        <div className="rounded-3xl border border-neutral-200/60 bg-white/80 p-6 shadow-xl backdrop-blur">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-neutral-900">Expired Sessions</h3>
              <p className="text-sm text-neutral-600">{expiredSessions.length} expired sessions</p>
            </div>
            <button className="rounded-xl px-4 py-2 text-sm font-semibold text-white shadow-lg transition-all hover:shadow-xl" style={{ background: 'linear-gradient(to right, #2563EB, #1D4ED8)', boxShadow: '0 10px 25px rgba(37,99,235,0.3)' }} onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 15px 35px rgba(37,99,235,0.4)'} onMouseLeave={(e) => e.currentTarget.style.boxShadow = '0 10px 25px rgba(37,99,235,0.3)'}>
              Clean Up All
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead>
                <tr className="border-b border-neutral-200/60 bg-neutral-50/50 text-left text-xs font-semibold uppercase tracking-wide text-neutral-600">
                  <th className="px-6 py-3">User</th>
                  <th className="px-6 py-3">Expired On</th>
                  <th className="px-6 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200/60">
                {expiredSessions.slice(0, 10).map(session => (
                  <tr key={session.id} className="transition-colors hover:bg-neutral-50/50">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-neutral-400 to-neutral-500 text-white font-bold">
                          {session.user.name?.[0]?.toUpperCase() || '?'}
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-neutral-900">{session.user.name || 'Unknown'}</div>
                          <div className="text-xs text-neutral-600">{session.user.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-neutral-600">
                      {new Date(session.expires).toLocaleString()}
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-semibold text-red-700">
                        <span className="inline-block h-1.5 w-1.5 rounded-full bg-red-500"></span>
                        Expired
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

function EventsTab({
  events,
  searchTerm,
  setSearchTerm,
  timeFilter,
  setTimeFilter,
}: {
  events: SecurityEvent[];
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  timeFilter: '24h' | '7d' | '30d' | 'all';
  setTimeFilter: (filter: '24h' | '7d' | '30d' | 'all') => void;
}) {
  return (
    <div className="rounded-3xl border border-neutral-200/60 bg-white/80 p-6 shadow-xl backdrop-blur">
      {/* Filters */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex-1">
          <div className="relative">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search events by email, description, or IP..."
              className="w-full rounded-xl border-2 bg-white px-4 py-2.5 pl-10 text-sm outline-none transition-all"
              style={{ borderColor: '#e5e5e5' }}
              onFocus={(e) => { e.currentTarget.style.borderColor = '#2563EB'; e.currentTarget.style.boxShadow = '0 0 0 4px rgba(37,99,235,0.1)'; }}
              onBlur={(e) => { e.currentTarget.style.borderColor = '#e5e5e5'; e.currentTarget.style.boxShadow = 'none'; }}
            />
            <svg className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>
        <div className="flex gap-2">
          <FilterButton active={timeFilter === '24h'} onClick={() => setTimeFilter('24h')} label="24h" />
          <FilterButton active={timeFilter === '7d'} onClick={() => setTimeFilter('7d')} label="7d" />
          <FilterButton active={timeFilter === '30d'} onClick={() => setTimeFilter('30d')} label="30d" />
          <FilterButton active={timeFilter === 'all'} onClick={() => setTimeFilter('all')} label="All" />
        </div>
      </div>

      {/* Events Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full">
          <thead>
            <tr className="border-b border-neutral-200/60 bg-neutral-50/50 text-left text-xs font-semibold uppercase tracking-wide text-neutral-600">
              <th className="px-6 py-3">Event</th>
              <th className="px-6 py-3">User</th>
              <th className="px-6 py-3">Description</th>
              <th className="px-6 py-3">IP Address</th>
              <th className="px-6 py-3">Timestamp</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-200/60">
            {events.map(event => (
              <tr key={event.id} className="transition-colors hover:bg-neutral-50/50">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">{getEventIcon(event.type)}</span>
                    <span className={`rounded-full px-2 py-1 text-xs font-semibold ${getEventColor(event.type)}`}>
                      {event.type.replace('_', ' ')}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-neutral-900">{event.email}</td>
                <td className="px-6 py-4 text-sm text-neutral-600">{event.description}</td>
                <td className="px-6 py-4">
                  <code className="rounded bg-neutral-100 px-2 py-1 text-xs font-mono text-neutral-700">
                    {event.ipAddress}
                  </code>
                </td>
                <td className="px-6 py-4 text-sm text-neutral-600">
                  {new Date(event.timestamp).toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {events.length === 0 && (
          <div className="py-12 text-center text-sm text-neutral-500">
            {searchTerm ? 'No events match your search' : 'No security events recorded'}
          </div>
        )}
      </div>

      {/* Pagination info */}
      {events.length > 0 && (
        <div className="mt-6 flex items-center justify-between border-t border-neutral-200 pt-4">
          <p className="text-sm text-neutral-600">
            Showing <span className="font-semibold">{events.length}</span> events
          </p>
        </div>
      )}
    </div>
  );
}

function FilterButton({ active, onClick, label }: { active: boolean; onClick: () => void; label: string }) {
  return (
    <button
      onClick={onClick}
      className={`rounded-lg px-4 py-2 text-sm font-semibold transition-all ${
        active
          ? 'bg-violet-600 text-white shadow-lg shadow-violet-500/30'
          : 'border border-neutral-300 bg-white text-neutral-700 hover:bg-neutral-50'
      }`}
    >
      {label}
    </button>
  );
}

function getEventColor(type: string) {
  switch (type) {
    case 'LOGIN': return 'bg-yellow-100 text-yellow-700';
    case 'LOGOUT': return 'bg-yellow-100 text-yellow-700';
    case 'PASSWORD_CHANGE': return 'bg-yellow-100 text-yellow-700';
    case 'ROLE_CHANGE': return 'bg-yellow-100 text-yellow-700';
    case 'ACCOUNT_CREATED': return 'bg-yellow-100 text-yellow-700';
    case 'FAILED_LOGIN': return 'bg-red-100 text-red-700';
    default: return 'bg-yellow-100 text-yellow-700';
  }
}

function SettingsTab() {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* Session Settings */}
      <div className="rounded-3xl border border-neutral-200/60 bg-white/80 p-6 shadow-xl backdrop-blur">
        <h3 className="mb-6 text-lg font-bold text-neutral-900">⚙️ Session Settings</h3>
        <div className="space-y-4">
          <div>
            <label className="mb-2 block text-sm font-semibold text-neutral-700">Session Timeout</label>
            <select
              defaultValue="30days"
              className="w-full rounded-xl border-2 bg-white px-4 py-2.5 text-sm outline-none transition-all"
              style={{ borderColor: '#e5e5e5' }}
              onFocus={(e) => { e.currentTarget.style.borderColor = '#2563EB'; e.currentTarget.style.boxShadow = '0 0 0 4px rgba(37,99,235,0.1)'; }}
              onBlur={(e) => { e.currentTarget.style.borderColor = '#e5e5e5'; e.currentTarget.style.boxShadow = 'none'; }}
            >
              <option value="15min">15 minutes</option>
              <option value="30min">30 minutes</option>
              <option value="1hour">1 hour</option>
              <option value="24hours">24 hours</option>
              <option value="30days">30 days</option>
            </select>
          </div>
          <div>
            <label className="mb-2 block text-sm font-semibold text-neutral-700">Max Active Sessions</label>
            <input
              type="number"
              defaultValue={5}
              className="w-full rounded-xl border-2 bg-white px-4 py-2.5 text-sm outline-none transition-all"
              style={{ borderColor: '#e5e5e5' }}
              onFocus={(e) => { e.currentTarget.style.borderColor = '#2563EB'; e.currentTarget.style.boxShadow = '0 0 0 4px rgba(37,99,235,0.1)'; }}
              onBlur={(e) => { e.currentTarget.style.borderColor = '#e5e5e5'; e.currentTarget.style.boxShadow = 'none'; }}
            />
          </div>
          <div className="flex items-center justify-between rounded-xl border border-neutral-200 bg-neutral-50 p-4">
            <div>
              <div className="text-sm font-semibold text-neutral-900">Auto-logout on inactivity</div>
              <div className="text-xs text-neutral-600">Automatically log out inactive users</div>
            </div>
            <label className="relative inline-flex cursor-pointer items-center">
              <input type="checkbox" className="peer sr-only" defaultChecked />
              <div className="peer h-6 w-11 rounded-full bg-neutral-300 after:absolute after:left-[2px] after:top-[2px] after:h-5 after:w-5 after:rounded-full after:bg-white after:transition-all after:content-[''] peer-checked:bg-violet-600 peer-checked:after:translate-x-full peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-violet-300"></div>
            </label>
          </div>
        </div>
      </div>

      {/* Security Policies */}
      <div className="rounded-3xl border border-neutral-200/60 bg-white/80 p-6 shadow-xl backdrop-blur">
        <h3 className="mb-6 text-lg font-bold text-neutral-900">🛡️ Security Policies</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between rounded-xl border border-neutral-200 bg-neutral-50 p-4">
            <div>
              <div className="text-sm font-semibold text-neutral-900">Two-Factor Authentication</div>
              <div className="text-xs text-neutral-600">Require 2FA for all admin users</div>
            </div>
            <label className="relative inline-flex cursor-pointer items-center">
              <input type="checkbox" className="peer sr-only" defaultChecked />
              <div className="peer h-6 w-11 rounded-full bg-neutral-300 after:absolute after:left-[2px] after:top-[2px] after:h-5 after:w-5 after:rounded-full after:bg-white after:transition-all after:content-[''] peer-checked:bg-violet-600 peer-checked:after:translate-x-full peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-violet-300"></div>
            </label>
          </div>
          <div className="flex items-center justify-between rounded-xl border border-neutral-200 bg-neutral-50 p-4">
            <div>
              <div className="text-sm font-semibold text-neutral-900">Password Expiration</div>
              <div className="text-xs text-neutral-600">Force password change every 90 days</div>
            </div>
            <label className="relative inline-flex cursor-pointer items-center">
              <input type="checkbox" className="peer sr-only" />
              <div className="peer h-6 w-11 rounded-full bg-neutral-300 after:absolute after:left-[2px] after:top-[2px] after:h-5 after:w-5 after:rounded-full after:bg-white after:transition-all after:content-[''] peer-checked:bg-violet-600 peer-checked:after:translate-x-full peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-violet-300"></div>
            </label>
          </div>
          <div className="flex items-center justify-between rounded-xl border border-neutral-200 bg-neutral-50 p-4">
            <div>
              <div className="text-sm font-semibold text-neutral-900">IP Whitelist</div>
              <div className="text-xs text-neutral-600">Restrict admin access to specific IPs</div>
            </div>
            <label className="relative inline-flex cursor-pointer items-center">
              <input type="checkbox" className="peer sr-only" />
              <div className="peer h-6 w-11 rounded-full bg-neutral-300 after:absolute after:left-[2px] after:top-[2px] after:h-5 after:w-5 after:rounded-full after:bg-white after:transition-all after:content-[''] peer-checked:bg-violet-600 peer-checked:after:translate-x-full peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-violet-300"></div>
            </label>
          </div>
        </div>
      </div>

      {/* Audit Log Settings */}
      <div className="rounded-3xl border border-neutral-200/60 bg-white/80 p-6 shadow-xl backdrop-blur">
        <h3 className="mb-6 text-lg font-bold text-neutral-900">📜 Audit Log Settings</h3>
        <div className="space-y-4">
          <div>
            <label className="mb-2 block text-sm font-semibold text-neutral-700">Log Retention Period</label>
            <select
              defaultValue="1year"
              className="w-full rounded-xl border-2 bg-white px-4 py-2.5 text-sm outline-none transition-all"
              style={{ borderColor: '#e5e5e5' }}
              onFocus={(e) => { e.currentTarget.style.borderColor = '#2563EB'; e.currentTarget.style.boxShadow = '0 0 0 4px rgba(37,99,235,0.1)'; }}
              onBlur={(e) => { e.currentTarget.style.borderColor = '#e5e5e5'; e.currentTarget.style.boxShadow = 'none'; }}
            >
              <option value="30days">30 days</option>
              <option value="90days">90 days</option>
              <option value="1year">1 year</option>
              <option value="forever">Forever</option>
            </select>
          </div>
          <div className="flex items-center justify-between rounded-xl border border-neutral-200 bg-neutral-50 p-4">
            <div>
              <div className="text-sm font-semibold text-neutral-900">Log All Events</div>
              <div className="text-xs text-neutral-600">Record all security events</div>
            </div>
            <label className="relative inline-flex cursor-pointer items-center">
              <input type="checkbox" className="peer sr-only" defaultChecked />
              <div className="peer h-6 w-11 rounded-full bg-neutral-300 after:absolute after:left-[2px] after:top-[2px] after:h-5 after:w-5 after:rounded-full after:bg-white after:transition-all after:content-[''] peer-checked:bg-violet-600 peer-checked:after:translate-x-full peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-violet-300"></div>
            </label>
          </div>
        </div>
      </div>

      {/* Notification Settings */}
      <div className="rounded-3xl border border-neutral-200/60 bg-white/80 p-6 shadow-xl backdrop-blur">
        <h3 className="mb-6 text-lg font-bold text-neutral-900">🔔 Notification Settings</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between rounded-xl border border-neutral-200 bg-neutral-50 p-4">
            <div>
              <div className="text-sm font-semibold text-neutral-900">Failed Login Alerts</div>
              <div className="text-xs text-neutral-600">Notify on multiple failed attempts</div>
            </div>
            <label className="relative inline-flex cursor-pointer items-center">
              <input type="checkbox" className="peer sr-only" defaultChecked />
              <div className="peer h-6 w-11 rounded-full bg-neutral-300 after:absolute after:left-[2px] after:top-[2px] after:h-5 after:w-5 after:rounded-full after:bg-white after:transition-all after:content-[''] peer-checked:bg-violet-600 peer-checked:after:translate-x-full peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-violet-300"></div>
            </label>
          </div>
          <div className="flex items-center justify-between rounded-xl border border-neutral-200 bg-neutral-50 p-4">
            <div>
              <div className="text-sm font-semibold text-neutral-900">New Device Login</div>
              <div className="text-xs text-neutral-600">Alert on login from new device</div>
            </div>
            <label className="relative inline-flex cursor-pointer items-center">
              <input type="checkbox" className="peer sr-only" defaultChecked />
              <div className="peer h-6 w-11 rounded-full bg-neutral-300 after:absolute after:left-[2px] after:top-[2px] after:h-5 after:w-5 after:rounded-full after:bg-white after:transition-all after:content-[''] peer-checked:bg-violet-600 peer-checked:after:translate-x-full peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-violet-300"></div>
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}


