"use client";

import { useEffect, useState } from "react";

type Contact = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  subject: string;
  message: string;
  status: "NEW" | "READ" | "REPLIED" | "ARCHIVED";
  createdAt: string;
};

export default function MessagesPage() {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(true);
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);

  useEffect(() => {
    fetchContacts();
  }, []);

  const fetchContacts = async () => {
    try {
      const res = await fetch("/api/contact");
      const data = await res.json();
      setContacts(data.contacts || []);
    } catch (error) {
      console.error("Error fetching contacts:", error);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id: string, status: string) => {
    try {
      await fetch("/api/contact", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status }),
      });
      fetchContacts();
    } catch (error) {
      console.error("Error updating status:", error);
    }
  };

  const getStatusBadge = (status: string) => {
    const styles = {
      NEW: "bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-lg shadow-blue-500/30",
      READ: "text-white shadow-lg",
      REPLIED: "bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-lg shadow-emerald-500/30",
      ARCHIVED: "bg-gradient-to-r from-gray-500 to-slate-500 text-white shadow-lg shadow-gray-500/30",
    };
    const labels = { NEW: "Nouveau", READ: "Lu", REPLIED: "Répondu", ARCHIVED: "Archivé" };

    return (
      <span
        className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold ${styles[status as keyof typeof styles]}`}
        style={status === 'READ' ? { background: 'linear-gradient(to right, #2563EB, #1D4ED8)', boxShadow: '0 10px 25px rgba(37,99,235,0.3)' } : {}}
      >
        {labels[status as keyof typeof labels]}
      </span>
    );
  };

  if (loading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-yellow-200 border-t-yellow-600"></div>
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="mb-6 sm:mb-8">
        <div className="flex items-center gap-3 sm:gap-4">
          <div className="flex h-12 w-12 sm:h-16 sm:w-16 items-center justify-center rounded-xl sm:rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-600 shadow-lg shadow-blue-500/30">
            <span className="text-2xl sm:text-3xl">📧</span>
          </div>
          <div>
            <h1 className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-2xl sm:text-3xl lg:text-4xl font-black text-transparent">
              Messages
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-neutral-600">Gérez les messages de contact</p>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="mb-6 sm:mb-8 grid gap-4 sm:gap-6 grid-cols-2 md:grid-cols-4">
        {[
          { label: "Total", count: contacts.length, color: "from-yellow-400 to-yellow-600", icon: "" },
          { label: "Nouveaux", count: contacts.filter(c => c.status === "NEW").length, color: "from-yellow-400 to-yellow-600", icon: "" },
          { label: "Lus", count: contacts.filter(c => c.status === "READ").length, color: "from-yellow-400 to-yellow-600", icon: "" },
          { label: "Répondus", count: contacts.filter(c => c.status === "REPLIED").length, color: "from-yellow-400 to-yellow-600", icon: "" },
        ].map((stat) => (
          <div key={stat.label} className="group relative overflow-hidden rounded-xl sm:rounded-2xl border border-white/20 bg-white/80 p-4 sm:p-6 shadow-xl backdrop-blur-xl transition-all hover:scale-105">
            <div className={`absolute -inset-1 rounded-xl sm:rounded-2xl bg-gradient-to-r ${stat.color} opacity-0 blur-xl transition-opacity group-hover:opacity-20`}></div>
            <div className="relative">
              <div className="mb-1 sm:mb-2 text-2xl sm:text-3xl">{stat.icon}</div>
              <div className="text-2xl sm:text-3xl font-black text-neutral-900">{stat.count}</div>
              <div className="text-xs sm:text-sm font-medium text-neutral-600 truncate">{stat.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Messages List */}
      {contacts.length === 0 ? (
        <div className="rounded-2xl sm:rounded-3xl border border-white/20 bg-white/60 p-8 sm:p-12 text-center backdrop-blur-xl">
          <div className="text-4xl sm:text-5xl lg:text-6xl">📭</div>
          <h3 className="mt-3 sm:mt-4 text-lg sm:text-xl font-bold text-neutral-900">Aucun message</h3>
          <p className="mt-2 text-sm sm:text-base text-neutral-600">Les messages de contact apparaîtront ici</p>
        </div>
      ) : (
        <div className="space-y-3 sm:space-y-4">
          {contacts.map((contact) => (
            <div
              key={contact.id}
              className="group relative overflow-hidden rounded-2xl sm:rounded-3xl border border-white/20 bg-white/80 shadow-xl backdrop-blur-xl transition-all hover:scale-[1.01]"
            >
              <div className="absolute -inset-1 rounded-2xl sm:rounded-3xl bg-gradient-to-r from-blue-500 to-cyan-500 opacity-0 blur-xl transition-opacity group-hover:opacity-20"></div>

              <div className="relative p-4 sm:p-6">
                <div className="flex items-start justify-between gap-3 sm:gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="mb-2 sm:mb-3 flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-3">
                      <h3 className="text-base sm:text-lg lg:text-xl font-bold text-neutral-900 truncate">{contact.name}</h3>
                      {getStatusBadge(contact.status)}
                    </div>

                    <div className="mb-3 sm:mb-4 space-y-1.5 sm:space-y-2">
                      <p className="flex items-center gap-2 text-xs sm:text-sm text-neutral-600">
                        <span>✉️</span>
                        <a href={`mailto:${contact.email}`} className="hover:text-emerald-600 truncate">{contact.email}</a>
                      </p>
                      {contact.phone && (
                        <p className="flex items-center gap-2 text-xs sm:text-sm text-neutral-600">
                          <span>📞</span>
                          <a href={`tel:${contact.phone}`} className="hover:text-emerald-600">{contact.phone}</a>
                        </p>
                      )}
                      <p className="flex items-center gap-2 text-xs sm:text-sm text-neutral-600">
                        <span>📅</span>
                        <span className="truncate">{new Date(contact.createdAt).toLocaleDateString("fr-FR", {
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}</span>
                      </p>
                    </div>

                    <div className="mb-3 sm:mb-4 rounded-xl sm:rounded-2xl border-2 border-emerald-100 bg-gradient-to-br from-emerald-50 to-teal-50 p-3 sm:p-4">
                      <p className="mb-1 sm:mb-2 text-xs sm:text-sm font-bold text-emerald-900">📋 Sujet:</p>
                      <p className="text-sm sm:text-base font-semibold text-neutral-900">{contact.subject}</p>
                    </div>

                    <div className="rounded-xl sm:rounded-2xl border border-neutral-200 bg-white p-3 sm:p-4">
                      <p className="mb-1 sm:mb-2 text-xs sm:text-sm font-bold text-neutral-700">💬 Message:</p>
                      <p className="whitespace-pre-wrap text-xs sm:text-sm leading-relaxed text-neutral-700">{contact.message}</p>
                    </div>

                    {/* Actions */}
                    <div className="mt-3 sm:mt-4 flex flex-wrap gap-2">
                      <button
                        onClick={() => updateStatus(contact.id, "READ")}
                        className="rounded-full bg-gradient-to-r from-amber-500 to-orange-500 px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-bold text-white shadow-lg transition-all hover:scale-105 hover:shadow-amber-500/50"
                      >
                        <span className="hidden sm:inline">👁️ Marquer comme lu</span>
                        <span className="sm:hidden">👁️ Lu</span>
                      </button>
                      <button
                        onClick={() => updateStatus(contact.id, "REPLIED")}
                        className="rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-bold text-white shadow-lg transition-all hover:scale-105 hover:shadow-emerald-500/50"
                      >
                        <span className="hidden sm:inline">✅ Marquer comme répondu</span>
                        <span className="sm:hidden">✅ Répondu</span>
                      </button>
                      <button
                        onClick={() => updateStatus(contact.id, "ARCHIVED")}
                        className="rounded-full bg-gradient-to-r from-gray-500 to-slate-500 px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-bold text-white shadow-lg transition-all hover:scale-105 hover:shadow-gray-500/50"
                      >
                        <span className="hidden sm:inline">📦 Archiver</span>
                        <span className="sm:hidden">📦</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}


