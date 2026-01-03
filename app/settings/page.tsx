"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Navbar from "@/components/Navbar";
import { useTheme } from "@/contexts/ThemeContext";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Moon, Sun, User, Globe } from "lucide-react";

export default function SettingsPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
  }, [status, router]);

  if (status === "loading") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-neutral-50 dark:bg-neutral-950">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-t-transparent" style={{ borderColor: '#2563EB transparent transparent transparent' }}></div>
      </div>
    );
  }

  if (!session) {
    return null;
  }

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-950 transition-colors">
      <Navbar />
      <div className="mx-auto max-w-5xl px-4 sm:px-6 py-6 sm:py-12">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-black mb-2 text-transparent bg-clip-text" style={{ backgroundImage: 'linear-gradient(to right, #2563EB, #1D4ED8, #1D4ED8)' }}>
            Paramètres
          </h1>
          <p style={{ color: '#1D4ED8' }}>
            Gérez vos préférences et paramètres de compte
          </p>
        </div>

        <div className="space-y-6">
          {/* Theme Settings */}
          <Card className="overflow-hidden border-2 hover:shadow-lg transition-shadow">
            <CardHeader className="bg-gradient-to-r from-yellow-50 to-yellow-100 dark:from-yellow-950 dark:to-yellow-900">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-yellow-400 to-yellow-600 text-white shadow-lg">
                  {theme === "dark" ? <Moon className="h-6 w-6" /> : <Sun className="h-6 w-6" />}
                </div>
                <div>
                  <CardTitle className="text-xl">Thème d&apos;affichage</CardTitle>
                  <CardDescription>Choisissez entre le mode clair et sombre</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Badge variant={theme === "light" ? "default" : "secondary"} className="text-sm px-4 py-2">
                    {theme === "light" ? "☀️ Mode Clair" : "🌙 Mode Sombre"}
                  </Badge>
                  <span className="text-sm text-neutral-600 dark:text-neutral-400">
                    Actuellement actif
                  </span>
                </div>
                <Button onClick={toggleTheme} size="lg" className="gap-2">
                  {theme === "light" ? (
                    <>
                      <Moon className="h-5 w-5" />
                      Passer au mode sombre
                    </>
                  ) : (
                    <>
                      <Sun className="h-5 w-5" />
                      Passer au mode clair
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Account Settings */}
          <Card className="overflow-hidden border-2 hover:shadow-lg transition-shadow">
            <CardHeader className="bg-gradient-to-r from-yellow-50 to-amber-50 dark:from-yellow-950 dark:to-amber-950">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-yellow-500 to-amber-500 text-white shadow-lg">
                  <User className="h-6 w-6" />
                </div>
                <div>
                  <CardTitle className="text-xl">Informations du compte</CardTitle>
                  <CardDescription>Vos informations personnelles</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between py-3 border-b border-neutral-200 dark:border-neutral-800">
                  <span className="text-sm font-medium text-neutral-600 dark:text-neutral-400">Nom</span>
                  <span className="text-sm font-bold text-neutral-900 dark:text-neutral-100">{session.user?.name || "Non défini"}</span>
                </div>
                <div className="flex items-center justify-between py-3 border-b border-neutral-200 dark:border-neutral-800">
                  <span className="text-sm font-medium text-neutral-600 dark:text-neutral-400">Email</span>
                  <span className="text-sm font-bold text-neutral-900 dark:text-neutral-100">{session.user?.email}</span>
                </div>
                <div className="flex items-center justify-between py-3">
                  <span className="text-sm font-medium text-neutral-600 dark:text-neutral-400">Rôle</span>
                  <Badge variant={(session.user as { role?: string })?.role === "ADMIN" ? "default" : "secondary"}>
                    {(session.user as { role?: string })?.role === "ADMIN" ? "👑 Administrateur" : "👤 Utilisateur"}
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Language Settings */}
          <Card className="overflow-hidden border-2 hover:shadow-lg transition-shadow">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-950 dark:to-cyan-950">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 text-white shadow-lg">
                  <Globe className="h-6 w-6" />
                </div>
                <div>
                  <CardTitle className="text-xl">Langue et région</CardTitle>
                  <CardDescription>Préférences linguistiques</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Badge variant="default" className="text-sm px-4 py-2">
                    🇫🇷 Français
                  </Badge>
                  <span className="text-sm text-neutral-600 dark:text-neutral-400">
                    Langue par défaut
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}



