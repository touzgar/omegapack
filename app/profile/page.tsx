"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Image from "next/image";
import { UploadButton } from "@/lib/uploadthing";

export default function ProfilePage() {
  const { data: session, status, update } = useSession();
  const router = useRouter();
  const [editing, setEditing] = useState(false);
  const [changingPassword, setChangingPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
  }, [status, router]);

  useEffect(() => {
    if (session?.user) {
      setFormData({
        name: session.user.name || "",
        email: session.user.email || "",
      });
    }
  }, [session]);

  if (status === "loading") {
    return (
      <div className="min-h-screen bg-neutral-50">
        <Navbar />
        <div className="mx-auto max-w-7xl px-6 py-16">
          <div className="flex items-center justify-center">
            <div className="h-12 w-12 animate-spin rounded-full border-4 border-yellow-500 border-t-transparent"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!session) {
    return null;
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPasswordData({
      ...passwordData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    try {
      const response = await fetch("/api/user/profile", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        // Update session with new name - this triggers JWT callback
        await update({
          user: {
            name: formData.name,
          },
        });

        setMessage({ type: "success", text: "Profil mis à jour avec succès!" });
        setEditing(false);
      } else {
        setMessage({ type: "error", text: data.error || "Erreur lors de la mise à jour" });
      }
    } catch (error) {
      console.error("Error updating profile:", error);
      setMessage({ type: "error", text: "Erreur lors de la mise à jour" });
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setMessage({ type: "error", text: "Les mots de passe ne correspondent pas" });
      setLoading(false);
      return;
    }

    try {
      const response = await fetch("/api/user/change-password", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          currentPassword: passwordData.currentPassword,
          newPassword: passwordData.newPassword,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage({ type: "success", text: "Mot de passe changé avec succès!" });
        setChangingPassword(false);
        setPasswordData({
          currentPassword: "",
          newPassword: "",
          confirmPassword: "",
        });
      } else {
        setMessage({ type: "error", text: data.error || "Erreur lors du changement de mot de passe" });
      }
    } catch (error) {
      console.error("Error changing password:", error);
      setMessage({ type: "error", text: "Erreur lors du changement de mot de passe" });
    } finally {
      setLoading(false);
    }
  };

  const handleImageUpload = async (url: string) => {
    setLoading(true);
    setMessage(null);

    try {
      const response = await fetch("/api/user/profile", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          image: url,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        // Update session with new image - this triggers JWT callback
        await update({
          user: {
            image: url,
          },
        });

        setMessage({ type: "success", text: "✅ Photo de profil mise à jour avec succès!" });
        setLoading(false);
      } else {
        setMessage({ type: "error", text: data.error || "Erreur lors de la mise à jour de la photo" });
        setLoading(false);
      }
    } catch (error) {
      console.error("Error updating image:", error);
      setMessage({ type: "error", text: "Erreur lors de la mise à jour de la photo" });
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen" style={{ background: 'linear-gradient(to bottom right, #fafafa, #fffef0, #fffde0)' }}>
      {/* Animated Background Orbs - Yellow Only */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-40 -top-40 h-96 w-96 animate-pulse rounded-full blur-3xl" style={{ background: 'radial-gradient(circle, rgba(37,99,235,0.2), transparent)', animationDuration: '8s' }}></div>
        <div className="absolute -right-40 top-1/3 h-96 w-96 animate-pulse rounded-full blur-3xl" style={{ background: 'radial-gradient(circle, rgba(29,78,216,0.2), transparent)', animationDuration: '10s', animationDelay: '2s' }}></div>
        <div className="absolute bottom-0 left-1/3 h-96 w-96 animate-pulse rounded-full blur-3xl" style={{ background: 'radial-gradient(circle, rgba(204,204,0,0.15), transparent)', animationDuration: '12s', animationDelay: '4s' }}></div>
      </div>

      <Navbar />
      <div className="relative mx-auto max-w-6xl px-6 py-12">
        {/* Header with Glassmorphism */}
        <div className="mb-8 overflow-hidden rounded-3xl border border-white/20 bg-white/60 p-8 shadow-2xl backdrop-blur-xl">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl shadow-lg" style={{ background: 'linear-gradient(to bottom right, #2563EB, #1D4ED8)' }}>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="h-8 w-8 text-white">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
              </svg>
            </div>
            <div>
              <h1 className="text-4xl font-black text-transparent bg-clip-text" style={{ backgroundImage: 'linear-gradient(to right, #2563EB, #1D4ED8, #1D4ED8)' }}>
                Mon Profil
              </h1>
              <p className="mt-1 text-neutral-600">Gérez vos informations personnelles</p>
            </div>
          </div>
        </div>

        {/* Message Alert with Animation */}
        {message && (
          <div className={`mb-6 animate-in slide-in-from-top-4 fade-in duration-500 overflow-hidden rounded-2xl border p-5 shadow-lg backdrop-blur-sm ${message.type === "success" ? "border-yellow-300 bg-yellow-50/90 text-yellow-900" : "border-red-300 bg-red-50/90 text-red-900"}`}>
            <div className="flex items-center gap-3">
              {message.type === "success" ? (
                <div className="flex h-10 w-10 items-center justify-center rounded-full text-white" style={{ background: 'linear-gradient(135deg, #2563EB, #1D4ED8)' }}>
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="h-6 w-6">
                    <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                  </svg>
                </div>
              ) : (
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-red-500 text-white">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="h-6 w-6">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                  </svg>
                </div>
              )}
              <p className="font-semibold">{message.text}</p>
            </div>
          </div>
        )}

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Profile Card - Enhanced */}
          <div className="lg:col-span-1">
            <div className="group relative overflow-hidden rounded-3xl border border-white/20 bg-white/80 p-8 shadow-2xl backdrop-blur-xl transition-all">
              {/* Gradient Glow Effect */}
              <div className="absolute -inset-1 rounded-3xl opacity-0 blur-xl transition-opacity group-hover:opacity-30" style={{ background: 'linear-gradient(to right, #2563EB, #1D4ED8)' }}></div>

              <div className="relative text-center">
                <div className="relative mx-auto mb-6 h-32 w-32">
                  {/* Animated Ring */}
                  <div className="absolute inset-0 animate-spin-slow rounded-full p-1" style={{ background: 'linear-gradient(to right, #2563EB, #1D4ED8, #2563EB)' }}>
                    <div className="h-full w-full rounded-full bg-white"></div>
                  </div>

                  {/* Profile Image */}
                  <div className="absolute inset-2 overflow-hidden rounded-full bg-gradient-to-br from-neutral-100 to-neutral-200 shadow-xl">
                    {session.user?.image ? (
                      <Image
                        src={session.user.image}
                        alt={session.user.name || "User"}
                        width={112}
                        height={112}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center" style={{ background: 'linear-gradient(135deg, rgba(37,99,235,0.1), rgba(29,78,216,0.1))', color: '#1D4ED8' }}>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                          strokeWidth={1.5}
                          stroke="currentColor"
                          className="h-16 w-16"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z"
                          />
                        </svg>
                      </div>
                    )}
                  </div>
                </div>

                {/* Image Upload Button - Enhanced */}
                <div className="mb-6">
                  {loading ? (
                    <div className="flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-white shadow-lg" style={{ background: 'linear-gradient(135deg, #2563EB, #1D4ED8, #1D4ED8)' }}>
                      <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
                      <span>Mise à jour...</span>
                    </div>
                  ) : (
                    <UploadButton
                      endpoint="imageUploader"
                      onClientUploadComplete={(res) => {
                        if (res && res[0]) {
                          handleImageUpload(res[0].url);
                        }
                      }}
                      onUploadError={(error: Error) => {
                        setMessage({ type: "error", text: `Erreur: ${error.message}` });
                      }}
                      appearance={{
                        button: "ut-ready:hover:opacity-90 ut-uploading:cursor-not-allowed ut-uploading:opacity-50 text-white text-sm px-5 py-2.5 rounded-full font-semibold transition-all hover:shadow-xl hover:scale-105",
                        container: "w-full flex justify-center [&_button]:bg-gradient-to-r [&_button]:from-yellow-500 [&_button]:to-yellow-600",
                        allowedContent: "hidden",
                      }}
                    />
                  )}
                </div>

                <h2 className="mb-2 bg-gradient-to-r from-neutral-900 to-neutral-700 bg-clip-text text-2xl font-black text-transparent">
                  {session.user?.name || "Utilisateur"}
                </h2>
                <p className="mb-4 text-sm font-medium text-neutral-600">{session.user?.email}</p>

                {/* Role Badge - Enhanced */}
                <div className="inline-flex items-center gap-2 rounded-full px-4 py-2 shadow-lg" style={{ background: 'linear-gradient(to right, #2563EB, #1D4ED8)' }}>
                  <div className="h-2 w-2 animate-pulse rounded-full bg-white"></div>
                  <span className="text-sm font-bold text-white">
                    {(session.user as { role?: string })?.role === "ADMIN" ? "Administrateur" : "Utilisateur"}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Profile Information - Enhanced */}
          <div className="lg:col-span-2">
            <div className="group relative overflow-hidden rounded-3xl border border-white/20 bg-white/80 p-8 shadow-2xl backdrop-blur-xl transition-all hover:shadow-yellow-500/20">
              {/* Gradient Glow - Yellow */}
              <div className="absolute -inset-1 rounded-3xl opacity-0 blur-xl transition-opacity group-hover:opacity-20" style={{ background: 'linear-gradient(to right, #2563EB, #1D4ED8)' }}></div>

              <div className="relative mb-6 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl shadow-lg" style={{ background: 'linear-gradient(135deg, #2563EB, #1D4ED8)' }}>
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="h-6 w-6 text-white">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
                    </svg>
                  </div>
                  <h2 className="bg-gradient-to-r from-neutral-900 to-neutral-700 bg-clip-text text-2xl font-black text-transparent">
                    Informations personnelles
                  </h2>
                </div>
                {!editing && (
                  <button
                    onClick={() => setEditing(true)}
                    className="group/btn flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-white shadow-lg transition-all hover:scale-105 hover:shadow-xl"
                    style={{ background: 'linear-gradient(135deg, #2563EB, #1D4ED8, #1D4ED8)' }}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={2}
                      stroke="currentColor"
                      className="h-4 w-4 transition-transform group-hover/btn:rotate-12"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10"
                      />
                    </svg>
                    ✏️ Modifier
                  </button>
                )}
              </div>

              <div className="relative">
              {editing ? (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="mb-2 block text-sm font-bold text-neutral-700">
                      📝 Nom complet
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full rounded-xl border-2 border-neutral-200 bg-white px-5 py-3 font-medium transition-all focus:border-yellow-500 focus:outline-none focus:ring-4 focus:ring-yellow-500/20 dark:bg-neutral-800 dark:text-neutral-100"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="mb-2 block text-sm font-bold text-neutral-700">
                      ✉️ Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      disabled
                      className="w-full rounded-xl border-2 border-neutral-200 bg-neutral-100 px-5 py-3 font-medium text-neutral-500"
                    />
                    <p className="mt-2 flex items-center gap-2 text-xs font-medium text-neutral-500">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="h-4 w-4">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z" />
                      </svg>
                      L&apos;email ne peut pas être modifié
                    </p>
                  </div>

                  <div className="flex gap-3 pt-2">
                    <button
                      type="submit"
                      disabled={loading}
                      className="flex flex-1 items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold text-white shadow-lg transition-all hover:scale-105 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100"
                      style={{ background: 'linear-gradient(135deg, #2563EB, #1D4ED8, #1D4ED8)' }}
                    >
                      {loading ? (
                        <>
                          <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
                          <span>Enregistrement...</span>
                        </>
                      ) : (
                        <>
                          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="h-5 w-5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                          </svg>
                          Enregistrer
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setEditing(false);
                        setFormData({
                          name: session.user?.name || "",
                          email: session.user?.email || "",
                        });
                        setMessage(null);
                      }}
                      disabled={loading}
                      className="flex-1 rounded-xl border-2 border-neutral-300 bg-white px-6 py-3.5 text-sm font-bold text-neutral-900 transition-all hover:bg-neutral-50 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      Annuler
                    </button>
                  </div>
                </form>
              ) : (
                <div className="space-y-6">
                  <div className="rounded-2xl border-2 p-5" style={{ borderColor: '#2563EB40', background: 'linear-gradient(to bottom right, rgba(37,99,235,0.05), rgba(29,78,216,0.05))' }}>
                    <label className="mb-2 flex items-center gap-2 text-sm font-bold text-neutral-700">
                      <span className="text-lg">📝</span>
                      Nom complet
                    </label>
                    <p className="text-lg font-bold text-neutral-900">{session.user?.name || "Non renseigné"}</p>
                  </div>

                  <div className="rounded-2xl border-2 border-blue-100 bg-gradient-to-br from-blue-50 to-cyan-50 p-5">
                    <label className="mb-2 flex items-center gap-2 text-sm font-bold text-neutral-700">
                      <span className="text-lg">✉️</span>
                      Email
                    </label>
                    <p className="text-lg font-bold text-neutral-900">{session.user?.email}</p>
                  </div>

                  <div className="rounded-2xl border-2 border-purple-100 bg-gradient-to-br from-purple-50 to-pink-50 p-5">
                    <label className="mb-2 flex items-center gap-2 text-sm font-bold text-neutral-700">
                      Rôle
                    </label>
                    <p className="text-lg font-bold text-neutral-900">
                      {(session.user as { role?: string })?.role === "ADMIN" ? "Administrateur" : "Utilisateur"}
                    </p>
                  </div>
                </div>
              )}
              </div>
            </div>

            {/* Account Actions - Enhanced */}
            <div className="group relative mt-8 overflow-hidden rounded-3xl border border-white/20 bg-white/80 p-8 shadow-2xl backdrop-blur-xl transition-all hover:shadow-yellow-500/20">
              {/* Gradient Glow - Yellow */}
              <div className="absolute -inset-1 rounded-3xl opacity-0 blur-xl transition-opacity group-hover:opacity-20" style={{ background: 'linear-gradient(to right, #2563EB, #1D4ED8)' }}></div>

              <div className="relative mb-6 flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl shadow-lg" style={{ background: 'linear-gradient(135deg, #2563EB, #1D4ED8)' }}>
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="h-6 w-6 text-white">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.325.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 0 1 1.37.49l1.296 2.247a1.125 1.125 0 0 1-.26 1.431l-1.003.827c-.293.241-.438.613-.43.992a7.723 7.723 0 0 1 0 .255c-.008.378.137.75.43.991l1.004.827c.424.35.534.955.26 1.43l-1.298 2.247a1.125 1.125 0 0 1-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.47 6.47 0 0 1-.22.128c-.331.183-.581.495-.644.869l-.213 1.281c-.09.543-.56.94-1.11.94h-2.594c-.55 0-1.019-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 0 1-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 0 1-1.369-.49l-1.297-2.247a1.125 1.125 0 0 1 .26-1.431l1.004-.827c.292-.24.437-.613.43-.991a6.932 6.932 0 0 1 0-.255c.007-.38-.138-.751-.43-.992l-1.004-.827a1.125 1.125 0 0 1-.26-1.43l1.297-2.247a1.125 1.125 0 0 1 1.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.086.22-.128.332-.183.582-.495.644-.869l.214-1.28Z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                  </svg>
                </div>
                <h2 className="bg-gradient-to-r from-neutral-900 to-neutral-700 bg-clip-text text-2xl font-black text-transparent">
                  Actions du compte
                </h2>
              </div>

              <div className="relative space-y-4">
                <button
                  onClick={() => setChangingPassword(true)}
                  className="group/btn flex w-full items-center justify-between overflow-hidden rounded-2xl border-2 p-5 text-left transition-all hover:scale-[1.02] hover:shadow-lg"
                  style={{ borderColor: '#2563EB40', background: 'linear-gradient(to bottom right, rgba(37,99,235,0.05), rgba(29,78,216,0.05))' }}
                  onMouseEnter={(e) => e.currentTarget.style.borderColor = '#2563EB'}
                  onMouseLeave={(e) => e.currentTarget.style.borderColor = '#2563EB40'}
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl shadow-lg" style={{ background: 'linear-gradient(135deg, #2563EB, #1D4ED8)' }}>
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="h-6 w-6 text-white">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-bold text-neutral-900">🔐 Changer le mot de passe</p>
                      <p className="text-sm font-medium text-neutral-600">Modifier votre mot de passe</p>
                    </div>
                  </div>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2.5}
                    stroke="currentColor"
                    className="h-6 w-6 text-yellow-600 transition-transform group-hover/btn:translate-x-1"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
                  </svg>
                </button>

                <form action="/api/auth/signout" method="post">
                  <button
                    type="submit"
                    className="group/btn flex w-full items-center justify-between overflow-hidden rounded-2xl border-2 p-5 text-left transition-all hover:scale-[1.02] hover:shadow-lg"
                    style={{ borderColor: '#2563EB40', background: 'linear-gradient(to bottom right, rgba(37,99,235,0.05), rgba(29,78,216,0.05))' }}
                    onMouseEnter={(e) => e.currentTarget.style.borderColor = '#2563EB'}
                    onMouseLeave={(e) => e.currentTarget.style.borderColor = '#2563EB40'}
                  >
                    <div className="flex items-center gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl shadow-lg" style={{ background: 'linear-gradient(135deg, #2563EB, #1D4ED8)' }}>
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="h-6 w-6 text-white">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15M12 9l-3 3m0 0 3 3m-3-3h12.75" />
                        </svg>
                      </div>
                      <div>
                        <p className="font-bold text-red-900">🚪 Se déconnecter</p>
                        <p className="text-sm font-medium text-red-700">Déconnexion de votre compte</p>
                      </div>
                    </div>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={2.5}
                      stroke="currentColor"
                      className="h-6 w-6 text-red-600 transition-transform group-hover/btn:translate-x-1"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
                    </svg>
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Password Change Modal - Enhanced */}
      {changingPassword && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md animate-in zoom-in-95 fade-in duration-300 overflow-hidden rounded-3xl border border-white/20 bg-white/95 p-8 shadow-2xl backdrop-blur-xl">
            <div className="mb-8 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl shadow-lg" style={{ background: 'linear-gradient(135deg, #2563EB, #1D4ED8)' }}>
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="h-6 w-6 text-white">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z" />
                  </svg>
                </div>
                <h2 className="bg-gradient-to-r from-neutral-900 to-neutral-700 bg-clip-text text-2xl font-black text-transparent">
                  Changer le mot de passe
                </h2>
              </div>
              <button
                onClick={() => {
                  setChangingPassword(false);
                  setPasswordData({
                    currentPassword: "",
                    newPassword: "",
                    confirmPassword: "",
                  });
                  setMessage(null);
                }}
                className="rounded-full p-2 text-neutral-400 transition-all hover:bg-red-100 hover:text-red-600 hover:rotate-90"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                  stroke="currentColor"
                  className="h-6 w-6"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <form onSubmit={handlePasswordSubmit} className="space-y-6">
              <div>
                <label htmlFor="currentPassword" className="mb-2 block text-sm font-bold text-neutral-700">
                  🔒 Mot de passe actuel
                </label>
                <div className="relative">
                  <input
                    type={showCurrentPassword ? "text" : "password"}
                    id="currentPassword"
                    name="currentPassword"
                    value={passwordData.currentPassword}
                    onChange={handlePasswordChange}
                    required
                    className="w-full rounded-xl border-2 border-neutral-200 bg-white px-5 py-3 pr-12 font-medium transition-all focus:border-yellow-500 focus:outline-none focus:ring-4 focus:ring-yellow-500/20 dark:bg-neutral-800 dark:text-neutral-100"
                  />
                  <button
                    type="button"
                    onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-neutral-500 transition-colors hover:bg-neutral-100 hover:text-neutral-700"
                  >
                    {showCurrentPassword ? (
                      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                      </svg>
                    ) : (
                      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    )}
                  </button>
                </div>
              </div>

              <div>
                <label htmlFor="newPassword" className="mb-2 block text-sm font-bold text-neutral-700">
                  🔑 Nouveau mot de passe
                </label>
                <div className="relative">
                  <input
                    type={showNewPassword ? "text" : "password"}
                    id="newPassword"
                    name="newPassword"
                    value={passwordData.newPassword}
                    onChange={handlePasswordChange}
                    required
                    minLength={6}
                    className="w-full rounded-xl border-2 border-neutral-200 bg-white px-5 py-3 pr-12 font-medium transition-all focus:border-yellow-500 focus:outline-none focus:ring-4 focus:ring-yellow-500/20 dark:bg-neutral-800 dark:text-neutral-100"
                  />
                  <button
                    type="button"
                    onClick={() => setShowNewPassword(!showNewPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-neutral-500 transition-colors hover:bg-neutral-100 hover:text-neutral-700"
                  >
                    {showNewPassword ? (
                      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                      </svg>
                    ) : (
                      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    )}
                  </button>
                </div>
                <p className="mt-2 flex items-center gap-2 text-xs font-medium text-neutral-500">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="h-4 w-4">
                    <path strokeLinecap="round" strokeLinejoin="round" d="m11.25 11.25.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12V8.25Z" />
                  </svg>
                  Au moins 6 caractères
                </p>
              </div>

              <div>
                <label htmlFor="confirmPassword" className="mb-2 block text-sm font-bold text-neutral-700">
                  ✅ Confirmer le nouveau mot de passe
                </label>
                <div className="relative">
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    id="confirmPassword"
                    name="confirmPassword"
                    value={passwordData.confirmPassword}
                    onChange={handlePasswordChange}
                    required
                    minLength={6}
                    className="w-full rounded-xl border-2 border-neutral-200 bg-white px-5 py-3 pr-12 font-medium transition-all focus:border-yellow-500 focus:outline-none focus:ring-4 focus:ring-yellow-500/20 dark:bg-neutral-800 dark:text-neutral-100"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-neutral-500 transition-colors hover:bg-neutral-100 hover:text-neutral-700"
                  >
                    {showConfirmPassword ? (
                      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                      </svg>
                    ) : (
                      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    )}
                  </button>
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold text-white shadow-lg transition-all hover:scale-105 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100"
                  style={{ background: 'linear-gradient(135deg, #2563EB, #1D4ED8, #1D4ED8)' }}
                >
                  {loading ? (
                    <>
                      <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
                      <span>Changement...</span>
                    </>
                  ) : (
                    <>
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="h-5 w-5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                      </svg>
                      Changer le mot de passe
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setChangingPassword(false);
                    setPasswordData({
                      currentPassword: "",
                      newPassword: "",
                      confirmPassword: "",
                    });
                    setMessage(null);
                  }}
                  className="flex-1 rounded-xl border-2 border-neutral-300 bg-white px-6 py-3.5 text-sm font-bold text-neutral-900 transition-all hover:bg-neutral-50"
                >
                  Annuler
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}



