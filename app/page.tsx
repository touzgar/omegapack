"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useState, useEffect } from "react";
import Image from "next/image";
import { useCart } from "@/contexts/CartContext";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

type Product = {
  id: string;
  name: string;
  price: number;
  stock: number;
  image: string | null;
  status: string;
};

export default function Home() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [formStatus, setFormStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [formMessage, setFormMessage] = useState("");
  const [products, setProducts] = useState<Product[]>([]);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const { addToCart } = useCart();
  const [addedToCart, setAddedToCart] = useState<string | null>(null);
  const { data: session } = useSession();
  const router = useRouter();

  // Fetch products from database
  useEffect(() => {
    fetch("/api/admin/products")
      .then((res) => res.json())
      .then((data) => {
        // Filter only ACTIVE products and take first 6
        const activeProducts = data.products?.filter((p: Product) => p.status === "ACTIVE").slice(0, 6) || [];
        setProducts(activeProducts);
        setLoadingProducts(false);
      })
      .catch((error) => {
        console.error("Error fetching products:", error);
        setLoadingProducts(false);
      });
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus("loading");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok) {
        setFormStatus("success");
        setFormMessage(data.message);
        setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
      } else {
        setFormStatus("error");
        setFormMessage(data.error || "Une erreur est survenue");
      }
    } catch {
      setFormStatus("error");
      setFormMessage("Erreur de connexion au serveur");
    }
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-white">
      {/* Header */}
      <Navbar />

      {/* Hero Section - IQOS Style with Cyan Background - Fully Responsive */}
      <section className="relative overflow-hidden pt-16 sm:pt-20" style={{ background: 'linear-gradient(135deg, #00838F, #00ACC1, #00BCD4)' }}>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 py-12 sm:py-16 md:py-24 lg:py-32">
          <div className="grid items-center gap-6 sm:gap-8 lg:grid-cols-2">
            {/* Left Content */}
            <div className="text-white z-10 text-center lg:text-left">
              <h1 className="mb-4 sm:mb-6 text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black leading-tight">
                Nouvel OMEGAPACK
                <br />
                <span className="text-blue-300">PREMIUM</span>
              </h1>
              <p className="mb-6 sm:mb-8 text-base sm:text-lg md:text-xl leading-relaxed opacity-90">
                Bouteilles en verre
                <br />
                <span className="font-bold">d&apos;exception pour vos produits premium.</span>
              </p>
              <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 justify-center lg:justify-start">
                <a
                  href="/products"
                  className="group relative overflow-hidden rounded-full px-6 sm:px-8 py-3 sm:py-4 text-sm sm:text-base font-bold text-white shadow-2xl transition-all hover:scale-105"
                  style={{ background: '#2563EB' }}
                >
                  <span className="relative">Découvrir</span>
                </a>
                <a
                  href="#contact"
                  className="group relative overflow-hidden rounded-full border-2 border-white px-6 sm:px-8 py-3 sm:py-4 text-sm sm:text-base font-bold text-white shadow-lg transition-all hover:bg-white hover:text-cyan-900"
                >
                  <span className="relative">En savoir plus</span>
                </a>
              </div>
            </div>

            {/* Right Image - Large Product - Responsive */}
            <div className="relative h-[280px] sm:h-[350px] md:h-[450px] lg:h-[550px]">
              <div className="absolute inset-0 flex items-center justify-center">
                {/* Bottle Illustration - Cyan/Yellow Theme - Responsive Sizes */}
                <div className="relative h-full w-40 sm:w-52 md:w-64 transition-transform duration-700 hover:scale-105">
                  {/* Cap */}
                  <div className="absolute left-1/2 top-4 sm:top-6 md:top-8 h-10 sm:h-12 md:h-16 w-10 sm:w-12 md:w-16 -translate-x-1/2 rounded-b-full shadow-2xl" style={{ background: 'linear-gradient(to bottom, #2563EB, #1D4ED8)' }} />
                  {/* Neck */}
                  <div className="absolute left-1/2 top-14 sm:top-18 md:top-24 h-5 sm:h-6 md:h-8 w-14 sm:w-18 md:w-24 -translate-x-1/2 rounded-b-full shadow-2xl" style={{ background: 'linear-gradient(to bottom, #1D4ED8, #1E40AF)' }} />
                  {/* Body */}
                  <div className="absolute left-1/2 top-20 sm:top-24 md:top-32 h-48 sm:h-64 md:h-96 w-28 sm:w-36 md:w-48 -translate-x-1/2 rounded-b-[2rem] sm:rounded-b-[3rem] md:rounded-b-[4rem] rounded-t-[45%] shadow-2xl" style={{ background: 'linear-gradient(to bottom, rgba(255,255,255,0.9), rgba(37,99,235,0.3), rgba(37,99,235,0.5))' }} />
                  {/* Light Reflection */}
                  <div className="absolute inset-x-12 sm:inset-x-16 md:inset-x-24 top-28 sm:top-32 md:top-40 h-36 sm:h-48 md:h-64 rounded-full blur-2xl md:blur-3xl" style={{ background: 'rgba(255,255,255,0.4)' }} />
                  <div className="absolute left-1/2 top-32 sm:top-40 md:top-48 h-32 sm:h-44 md:h-56 w-2 sm:w-2.5 md:w-3 -translate-x-1/2 blur-sm" style={{ background: 'rgba(255,255,255,0.8)' }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Grid Section - IQOS Style 2x2 - Responsive */}
      <section className="relative mx-auto max-w-7xl px-4 sm:px-6 py-12 sm:py-16 md:py-24 lg:py-32">
        <div className="grid gap-0 grid-cols-1 sm:grid-cols-2">
          {/* Product 1 - Top Left - Cyan Background */}
          <div className="relative overflow-hidden group" style={{ background: 'linear-gradient(135deg, #00ACC1, #00BCD4)' }}>
            <div className="relative p-6 sm:p-8 md:p-12 lg:p-16 min-h-[280px] sm:min-h-[320px] md:min-h-[400px] flex flex-col justify-center">
              <h3 className="mb-3 sm:mb-4 text-2xl sm:text-3xl md:text-4xl font-black text-white">
                Nouvel OMEGAPACK
                <br />
                <span className="text-blue-300">PREMIUM</span>
              </h3>
              <ul className="mb-4 sm:mb-6 space-y-1.5 sm:space-y-2 text-white text-sm sm:text-base">
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-blue-300"></div>
                  <span>Verre premium</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-blue-300"></div>
                  <span>100% recyclable</span>
                </li>
                <li className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-blue-300"></div>
                  <span>Design élégant</span>
                </li>
              </ul>
              <a
                href="/products"
                className="inline-flex items-center justify-center rounded-full px-4 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-bold text-white transition-all hover:scale-105 w-fit"
                style={{ background: '#2563EB' }}
              >
                Découvrir maintenant
              </a>
            </div>
          </div>

          {/* Product 2 - Top Right - Image */}
          <div className="relative overflow-hidden bg-gradient-to-br from-purple-100 to-pink-100">
            <div className="relative p-6 sm:p-8 md:p-12 lg:p-16 min-h-[280px] sm:min-h-[320px] md:min-h-[400px] flex items-center justify-center">
              {/* Bottle Illustration - Purple/Pink - Responsive */}
              <div className="relative h-52 sm:h-64 md:h-80 w-20 sm:w-28 md:w-32 transition-transform duration-700 hover:scale-110">
                <div className="absolute left-1/2 top-0 h-8 sm:h-10 md:h-12 w-8 sm:w-10 md:w-12 -translate-x-1/2 rounded-b-full shadow-xl" style={{ background: 'linear-gradient(to bottom, #9C27B0, #E91E63)' }} />
                <div className="absolute left-1/2 top-8 sm:top-10 md:top-12 h-4 sm:h-5 md:h-6 w-12 sm:w-16 md:w-20 -translate-x-1/2 rounded-b-full shadow-xl" style={{ background: 'linear-gradient(to bottom, #E91E63, #F06292)' }} />
                <div className="absolute left-1/2 top-14 sm:top-16 md:top-20 h-36 sm:h-48 md:h-60 w-24 sm:w-28 md:w-36 -translate-x-1/2 rounded-b-[2rem] sm:rounded-b-[2.5rem] md:rounded-b-[3rem] rounded-t-[45%] shadow-2xl" style={{ background: 'linear-gradient(to bottom, rgba(156,39,176,0.3), rgba(233,30,99,0.5), rgba(240,98,146,0.7))' }} />
                <div className="absolute inset-x-12 sm:inset-x-16 md:inset-x-20 top-20 sm:top-24 md:top-28 h-28 sm:h-36 md:h-48 rounded-full blur-xl sm:blur-2xl" style={{ background: 'rgba(233,30,99,0.3)' }} />
              </div>
            </div>
          </div>

          {/* Product 3 - Bottom Left - Image */}
          <div className="relative overflow-hidden bg-gradient-to-br from-orange-100 to-yellow-100">
            <div className="relative p-6 sm:p-8 md:p-12 lg:p-16 min-h-[280px] sm:min-h-[320px] md:min-h-[400px] flex items-center justify-center">
              {/* Bottle Illustration - Orange/Yellow - Responsive */}
              <div className="relative h-52 sm:h-64 md:h-80 w-20 sm:w-28 md:w-32 transition-transform duration-700 hover:scale-110">
                <div className="absolute left-1/2 top-0 h-8 sm:h-10 md:h-12 w-8 sm:w-10 md:w-12 -translate-x-1/2 rounded-b-full shadow-xl" style={{ background: 'linear-gradient(to bottom, #FF9800, #FFC107)' }} />
                <div className="absolute left-1/2 top-8 sm:top-10 md:top-12 h-4 sm:h-5 md:h-6 w-12 sm:w-16 md:w-20 -translate-x-1/2 rounded-b-full shadow-xl" style={{ background: 'linear-gradient(to bottom, #FFC107, #FFEB3B)' }} />
                <div className="absolute left-1/2 top-14 sm:top-16 md:top-20 h-36 sm:h-48 md:h-60 w-24 sm:w-28 md:w-36 -translate-x-1/2 rounded-b-[2rem] sm:rounded-b-[2.5rem] md:rounded-b-[3rem] rounded-t-[45%] shadow-2xl" style={{ background: 'linear-gradient(to bottom, rgba(255,152,0,0.3), rgba(255,193,7,0.5), rgba(255,235,59,0.7))' }} />
                <div className="absolute inset-x-12 sm:inset-x-16 md:inset-x-20 top-20 sm:top-24 md:top-28 h-28 sm:h-36 md:h-48 rounded-full blur-xl sm:blur-2xl" style={{ background: 'rgba(255,193,7,0.3)' }} />
              </div>
            </div>
          </div>

          {/* Product 4 - Bottom Right - Cyan Background */}
          <div className="relative overflow-hidden group" style={{ background: 'linear-gradient(135deg, #00ACC1, #00BCD4)' }}>
            <div className="relative p-6 sm:p-8 md:p-12 lg:p-16 min-h-[280px] sm:min-h-[320px] md:min-h-[400px] flex flex-col justify-center">
              <h3 className="mb-3 sm:mb-4 text-2xl sm:text-3xl md:text-4xl font-black text-white">
                Essayer OMEGAPACK
                <br />
                <span className="text-blue-300">multicolore</span>
              </h3>
              <p className="mb-4 sm:mb-6 text-white opacity-90 text-sm sm:text-base">
                Découvrez notre gamme complète de bouteilles en verre premium. Chaque modèle est conçu pour sublimer vos produits.
              </p>
              <a
                href="/products"
                className="inline-flex items-center justify-center rounded-full px-4 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-bold text-white transition-all hover:scale-105 w-fit"
                style={{ background: '#2563EB' }}
              >
                En savoir plus
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Collections Premium Section - Yellow Theme with Innovative Cards - Responsive */}
      <section id="produits" className="relative py-12 sm:py-16 md:py-24 lg:py-32 overflow-hidden" style={{ background: 'linear-gradient(to bottom, #EFF6FF, #DBEAFE, #BFDBFE)' }}>
        {/* Animated Background Orbs - Hidden on mobile for performance */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none hidden sm:block">
          <div className="absolute top-20 left-10 w-48 sm:w-72 h-48 sm:h-72 rounded-full blur-2xl sm:blur-3xl animate-pulse" style={{ background: 'radial-gradient(circle, rgba(37,99,235,0.2), transparent)' }}></div>
          <div className="absolute bottom-20 right-10 w-64 sm:w-96 h-64 sm:h-96 rounded-full blur-2xl sm:blur-3xl animate-pulse" style={{ background: 'radial-gradient(circle, rgba(29,78,216,0.15), transparent)', animationDelay: '2s' }}></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] sm:w-[450px] md:w-[600px] h-[300px] sm:h-[450px] md:h-[600px] rounded-full blur-2xl sm:blur-3xl opacity-30" style={{ background: 'radial-gradient(circle, rgba(37,99,235,0.1), transparent)' }}></div>
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          {/* Title - Responsive */}
          <div className="mb-10 sm:mb-12 md:mb-16 text-center">
            <div className="mb-5 sm:mb-6 md:mb-8 inline-flex items-center justify-center">
              {/* Omega Icon - Yellow Glowing - Responsive */}
              <div className="relative">
                <div className="absolute inset-0 rounded-full blur-lg sm:blur-xl animate-pulse" style={{ background: 'rgba(37,99,235,0.4)' }}></div>
                <div className="relative flex h-16 w-16 sm:h-20 sm:w-20 md:h-24 md:w-24 lg:h-28 lg:w-28 items-center justify-center rounded-full shadow-xl sm:shadow-2xl" style={{ background: 'linear-gradient(135deg, #2563EB, #1D4ED8)', boxShadow: '0 15px 40px rgba(37,99,235,0.4)' }}>
                  <span className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-white drop-shadow-lg">Ω</span>
                </div>
              </div>
            </div>
            <h2 className="mb-4 sm:mb-6 text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-black px-4" style={{ color: '#1a1a1a' }}>
              Difficile de choisir?
            </h2>
            <p className="mx-auto max-w-3xl text-sm sm:text-base md:text-lg lg:text-xl px-4" style={{ color: '#666666' }}>
              Comparez la gamme <span className="font-black" style={{ color: '#1D4ED8' }}>OMEGAPACK PREMIUM</span> pour savoir quel produit vous conviendra le mieux.
            </p>
          </div>

          {/* Product Grid - Dynamic from Database - Responsive */}
          {loadingProducts ? (
            <div className="grid gap-4 sm:gap-6 md:gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="animate-pulse rounded-2xl sm:rounded-3xl bg-white/80 backdrop-blur-xl p-4 sm:p-5 md:p-6 shadow-lg sm:shadow-xl border-2" style={{ borderColor: '#2563EB40' }}>
                  <div className="mb-4 sm:mb-6 h-36 sm:h-44 md:h-52 rounded-xl sm:rounded-2xl" style={{ background: 'linear-gradient(135deg, #2563EB20, #1D4ED820)' }}></div>
                  <div className="mb-2 sm:mb-3 h-4 sm:h-5 w-16 sm:w-20 rounded-full" style={{ background: '#2563EB40' }}></div>
                  <div className="mb-2 h-5 sm:h-6 rounded-lg bg-neutral-200"></div>
                  <div className="mb-3 sm:mb-4 h-6 sm:h-8 w-20 sm:w-24 rounded-lg" style={{ background: '#2563EB60' }}></div>
                  <div className="mb-4 sm:mb-6 space-y-1.5 sm:space-y-2">
                    {[1, 2, 3].map((j) => (
                      <div key={j} className="h-3 sm:h-4 rounded bg-neutral-200"></div>
                    ))}
                  </div>
                  <div className="h-10 sm:h-12 rounded-full" style={{ background: 'linear-gradient(135deg, #2563EB40, #1D4ED840)' }}></div>
                </div>
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="rounded-2xl sm:rounded-3xl border-2 p-8 sm:p-12 md:p-16 text-center shadow-xl sm:shadow-2xl bg-white/80 backdrop-blur-xl" style={{ borderColor: '#2563EB', boxShadow: '0 20px 60px rgba(37,99,235,0.2)' }}>
              <div className="mb-3 sm:mb-4 text-4xl sm:text-5xl md:text-6xl">📦</div>
              <h3 className="mb-2 sm:mb-3 text-lg sm:text-xl md:text-2xl font-black text-neutral-900">Aucun produit disponible</h3>
              <p className="text-sm sm:text-base text-neutral-600">Les produits seront bientôt disponibles.</p>
            </div>
          ) : (
            <div className="grid gap-4 sm:gap-6 md:gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
              {products.slice(0, 4).map((product) => {
                return (
                  <div
                    key={product.id}
                    className="group relative overflow-hidden rounded-2xl sm:rounded-3xl bg-white/90 backdrop-blur-xl p-4 sm:p-5 md:p-6 shadow-lg sm:shadow-xl border-2 transition-all duration-500 hover:scale-[1.02] sm:hover:scale-[1.03] hover:-translate-y-2 sm:hover:-translate-y-3"
                    style={{
                      borderColor: 'rgba(37,99,235,0.3)',
                      boxShadow: '0 15px 40px rgba(0,0,0,0.08), 0 6px 20px rgba(37,99,235,0.15)'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = '#2563EB';
                      e.currentTarget.style.boxShadow = '0 25px 60px rgba(0,0,0,0.12), 0 12px 30px rgba(37,99,235,0.3)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = 'rgba(37,99,235,0.3)';
                      e.currentTarget.style.boxShadow = '0 15px 40px rgba(0,0,0,0.08), 0 6px 20px rgba(37,99,235,0.15)';
                    }}
                  >
                    {/* Glow Effect on Hover */}
                    <div className="absolute -inset-1 rounded-2xl sm:rounded-3xl opacity-0 blur-xl sm:blur-2xl transition-opacity duration-500 group-hover:opacity-100" style={{ background: 'radial-gradient(circle, rgba(37,99,235,0.3), transparent)' }}></div>

                    {/* Nouveau Badge - Yellow - Responsive */}
                    <div className="absolute top-3 sm:top-4 left-3 sm:left-4 z-10">
                      <span className="inline-flex items-center gap-1 rounded-full px-2 sm:px-3 py-1 sm:py-1.5 text-[10px] sm:text-xs font-bold text-white shadow-lg" style={{ background: 'linear-gradient(135deg, #2563EB, #1D4ED8)', boxShadow: '0 4px 15px rgba(37,99,235,0.4)' }}>
                        <span className="w-1 sm:w-1.5 h-1 sm:h-1.5 rounded-full bg-white animate-pulse"></span>
                        Nouveau
                      </span>
                    </div>

                    {/* Stock Badge - Responsive */}
                    {product.stock > 0 && product.stock < 10 && (
                      <div className="absolute top-3 sm:top-4 right-3 sm:right-4 z-10">
                        <span className="inline-block rounded-full px-1.5 sm:px-2 py-0.5 sm:py-1 text-[9px] sm:text-[10px] font-bold text-white" style={{ background: 'linear-gradient(135deg, #f97316, #ea580c)' }}>
                          Stock limité
                        </span>
                      </div>
                    )}

                    {/* Product Image - Gradient Background - Responsive */}
                    <div className="relative mb-4 sm:mb-6 flex h-36 sm:h-44 md:h-52 items-center justify-center rounded-xl sm:rounded-2xl p-3 sm:p-4 overflow-hidden" style={{ background: 'linear-gradient(135deg, #FFFEF0, #FFF9E0, #FFF4CC)' }}>
                      {/* Decorative Elements */}
                      <div className="absolute top-2 right-2 w-10 sm:w-16 h-10 sm:h-16 rounded-full blur-lg sm:blur-xl" style={{ background: 'rgba(37,99,235,0.3)' }}></div>
                      <div className="absolute bottom-2 left-2 w-8 sm:w-12 h-8 sm:h-12 rounded-full blur-md sm:blur-lg" style={{ background: 'rgba(29,78,216,0.2)' }}></div>

                      {product.image ? (
                        <Image
                          src={product.image}
                          alt={product.name}
                          width={180}
                          height={180}
                          className="relative z-10 h-full w-full object-contain transition-all duration-500 group-hover:scale-105 sm:group-hover:scale-110 group-hover:rotate-1 sm:group-hover:rotate-2 drop-shadow-lg sm:drop-shadow-xl"
                        />
                      ) : (
                        <div className="relative h-28 sm:h-36 md:h-44 w-16 sm:w-20 md:w-24 transition-all duration-500 group-hover:scale-110">
                          <div className="absolute left-1/2 top-0 h-6 sm:h-8 md:h-10 w-6 sm:w-8 md:w-10 -translate-x-1/2 rounded-b-full shadow-lg sm:shadow-xl" style={{ background: 'linear-gradient(to bottom, #2563EB, #1D4ED8)' }} />
                          <div className="absolute left-1/2 top-6 sm:top-8 md:top-10 h-3 sm:h-4 md:h-5 w-10 sm:w-12 md:w-14 -translate-x-1/2 rounded-b-full shadow-lg sm:shadow-xl" style={{ background: 'linear-gradient(to bottom, #1D4ED8, #1D4ED8)' }} />
                          <div className="absolute left-1/2 top-10 sm:top-12 md:top-16 h-18 sm:h-24 md:h-28 w-16 sm:w-20 md:w-24 -translate-x-1/2 rounded-b-2xl sm:rounded-b-3xl rounded-t-[45%] shadow-xl sm:shadow-2xl" style={{ background: 'linear-gradient(to bottom, rgba(37,99,235,0.4), rgba(29,78,216,0.6), rgba(204,204,0,0.8))' }} />
                        </div>
                      )}
                    </div>

                    {/* Product Info - Responsive */}
                    <div className="relative z-10">
                      {/* Product Name */}
                      <h3 className="mb-1.5 sm:mb-2 text-base sm:text-lg md:text-xl font-black text-neutral-900 line-clamp-1 transition-colors group-hover:text-neutral-800">{product.name}</h3>

                      {/* Product Description */}
                      <p className="mb-2 sm:mb-3 text-xs sm:text-sm" style={{ color: '#1D4ED8' }}>Qualité Premium · Familier. Amélioré.</p>

                      {/* Price */}
                      <p className="mb-3 sm:mb-5 text-xl sm:text-2xl md:text-3xl font-black" style={{ color: '#1D4ED8' }}>
                        {Number(product.price).toFixed(0)} <span className="text-sm sm:text-base md:text-lg">TND</span>
                      </p>

                      {/* Features List - Yellow Checkmarks - Responsive */}
                      <ul className="mb-4 sm:mb-6 space-y-1.5 sm:space-y-2.5">
                        {[
                          product.stock > 0 ? `En stock (${product.stock})` : "Rupture de stock",
                          "Verre premium",
                          "100% Recyclable",
                        ].map((feature, i) => (
                          <li key={i} className="flex items-center gap-2 sm:gap-3 text-xs sm:text-sm text-neutral-700">
                            <div className="flex h-4 w-4 sm:h-5 sm:w-5 items-center justify-center rounded-full flex-shrink-0" style={{ background: 'linear-gradient(135deg, #2563EB, #1D4ED8)' }}>
                              <svg className="h-2.5 w-2.5 sm:h-3 sm:w-3" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth="4">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                              </svg>
                            </div>
                            <span className="truncate">{feature}</span>
                          </li>
                        ))}
                      </ul>

                      {/* CTA Button - Yellow Gradient - Responsive */}
                      <button
                        onClick={() => {
                          if (!session) {
                            router.push("/auth/signin?callbackUrl=/");
                            return;
                          }
                          if (product.stock > 0) {
                            addToCart({
                              id: product.id,
                              name: product.name,
                              price: Number(product.price),
                              stock: product.stock,
                              image: product.image || undefined,
                            });
                            setAddedToCart(product.id);
                            setTimeout(() => setAddedToCart(null), 2000);
                          }
                        }}
                        disabled={product.stock === 0 || addedToCart === product.id}
                        className="relative w-full overflow-hidden rounded-full py-2.5 sm:py-3 md:py-3.5 text-center text-xs sm:text-sm font-bold transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-50"
                        style={
                          product.stock === 0
                            ? { background: '#d1d5db', color: '#6b7280' }
                            : addedToCart === product.id
                            ? { background: 'linear-gradient(135deg, #22c55e, #16a34a)', color: 'white', boxShadow: '0 6px 20px rgba(34,197,94,0.4)' }
                            : { background: 'linear-gradient(135deg, #2563EB, #1D4ED8, #1E40AF)', color: 'white', boxShadow: '0 6px 20px rgba(37,99,235,0.4)' }
                        }
                        onMouseEnter={(e) => {
                          if (product.stock > 0 && addedToCart !== product.id) {
                            e.currentTarget.style.transform = 'scale(1.02)';
                            e.currentTarget.style.boxShadow = '0 10px 30px rgba(37,99,235,0.5)';
                          }
                        }}
                        onMouseLeave={(e) => {
                          if (product.stock > 0 && addedToCart !== product.id) {
                            e.currentTarget.style.transform = 'scale(1)';
                            e.currentTarget.style.boxShadow = '0 6px 20px rgba(37,99,235,0.4)';
                          }
                        }}
                      >
                        {/* Shimmer Effect */}
                        {product.stock > 0 && addedToCart !== product.id && (
                          <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full"></div>
                        )}
                        <span className="relative flex items-center justify-center gap-1.5 sm:gap-2">
                          {product.stock === 0 ? (
                            <span className="hidden sm:inline">Rupture de stock</span>
                          ) : addedToCart === product.id ? (
                            <>
                              <svg className="h-4 w-4 sm:h-5 sm:w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                              </svg>
                              <span className="hidden sm:inline">Ajouté</span>
                            </>
                          ) : (
                            <>
                              <span className="sm:hidden">Acheter</span>
                              <span className="hidden sm:inline">Acheter maintenant</span>
                            </>
                          )}
                          {product.stock === 0 && <span className="sm:hidden">Épuisé</span>}
                        </span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Compare Button - Yellow Gradient - Responsive */}
          <div className="mt-10 sm:mt-12 md:mt-16 text-center">
            <a
              href="/products"
              className="group relative inline-flex items-center justify-center gap-2 sm:gap-3 rounded-full px-6 sm:px-8 md:px-10 py-3 sm:py-3.5 md:py-4 text-sm sm:text-base md:text-lg font-bold text-white transition-all duration-300 hover:scale-105 overflow-hidden"
              style={{ background: 'linear-gradient(135deg, #2563EB, #1D4ED8, #1E40AF)', boxShadow: '0 12px 35px rgba(37,99,235,0.35)' }}
              onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 18px 45px rgba(37,99,235,0.5)'}
              onMouseLeave={(e) => e.currentTarget.style.boxShadow = '0 12px 35px rgba(37,99,235,0.35)'}
            >
              <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full"></div>
              <span className="relative" style={{ color: 'white' }}>Comparer la gamme</span>
              <svg className="relative h-4 w-4 sm:h-5 sm:w-5 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="#1a1a1a" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </a>
          </div>

          {/* Bottom Features - Yellow Theme - Responsive */}
          <div className="mt-12 sm:mt-16 md:mt-20 grid gap-6 sm:gap-8 grid-cols-1 sm:grid-cols-3 border-t pt-10 sm:pt-12 md:pt-16" style={{ borderColor: 'rgba(37,99,235,0.3)' }}>
            {/* Livraison rapide */}
            <div className="group text-center transition-all duration-300 hover:-translate-y-2">
              <div className="mb-3 sm:mb-4 md:mb-5 inline-flex h-14 w-14 sm:h-16 sm:w-16 md:h-20 md:w-20 items-center justify-center rounded-xl sm:rounded-2xl shadow-lg sm:shadow-xl transition-all duration-300 group-hover:scale-110" style={{ background: 'linear-gradient(135deg, #2563EB, #1D4ED8)', boxShadow: '0 8px 25px rgba(37,99,235,0.3)' }}>
                <svg className="h-7 w-7 sm:h-8 sm:w-8 md:h-10 md:w-10" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
                </svg>
              </div>
              <h3 className="mb-2 sm:mb-3 text-base sm:text-lg md:text-xl font-black text-neutral-900">Livraison rapide</h3>
              <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed px-4 sm:px-0">
                Bénéficiez d&apos;une livraison gratuite en moins de 48h.
              </p>
            </div>

            {/* 12 mois de garantie */}
            <div className="group text-center transition-all duration-300 hover:-translate-y-2">
              <div className="mb-3 sm:mb-4 md:mb-5 inline-flex h-14 w-14 sm:h-16 sm:w-16 md:h-20 md:w-20 items-center justify-center rounded-xl sm:rounded-2xl shadow-lg sm:shadow-xl transition-all duration-300 group-hover:scale-110" style={{ background: 'linear-gradient(135deg, #2563EB, #1D4ED8)', boxShadow: '0 8px 25px rgba(37,99,235,0.3)' }}>
                <svg className="h-7 w-7 sm:h-8 sm:w-8 md:h-10 md:w-10" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="mb-2 sm:mb-3 text-base sm:text-lg md:text-xl font-black text-neutral-900">12 mois de garantie</h3>
              <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed px-4 sm:px-0">
                L&apos;achat d&apos;un appareil OMEGAPACK offre 12 mois de garantie.
              </p>
            </div>

            {/* Assistance produit */}
            <div className="group text-center transition-all duration-300 hover:-translate-y-2">
              <div className="mb-3 sm:mb-4 md:mb-5 inline-flex h-14 w-14 sm:h-16 sm:w-16 md:h-20 md:w-20 items-center justify-center rounded-xl sm:rounded-2xl shadow-lg sm:shadow-xl transition-all duration-300 group-hover:scale-110" style={{ background: 'linear-gradient(135deg, #2563EB, #1D4ED8)', boxShadow: '0 8px 25px rgba(37,99,235,0.3)' }}>
                <svg className="h-7 w-7 sm:h-8 sm:w-8 md:h-10 md:w-10" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <h3 className="mb-2 sm:mb-3 text-base sm:text-lg md:text-xl font-black text-neutral-900">Assistance produit</h3>
              <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed px-4 sm:px-0">
                Nos experts sont disponibles pour vous assister.
              </p>
            </div>
          </div>

          {/* Disclaimer - Responsive */}
          <div className="mt-8 sm:mt-10 md:mt-12 text-center">
            <p className="text-[10px] sm:text-xs px-4" style={{ color: '#1D4ED880' }}>
              *Uniquement disponible en mode Performance lorsque le mode pause n&apos;est pas activé.
            </p>
          </div>
        </div>
      </section>

      {/* À Propos Section - Yellow Theme - Responsive */}
      <section id="a-propos" className="relative mx-auto max-w-7xl px-4 sm:px-6 pb-12 sm:pb-16 md:pb-24 lg:pb-32">
        <div className="mb-8 sm:mb-12 md:mb-16 text-center">
          <div className="mb-3 sm:mb-4 inline-flex items-center gap-1.5 sm:gap-2 rounded-full border-2 px-2.5 sm:px-3 md:px-4 py-1 sm:py-1.5 md:py-2 text-[10px] sm:text-xs md:text-sm font-bold shadow-lg" style={{ borderColor: '#2563EB40', background: 'linear-gradient(to right, #2563EB10, #1D4ED810)', color: '#2563EB' }}>
            À Propos
          </div>
          <h2 className="mb-2 sm:mb-3 md:mb-4 text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-transparent bg-clip-text px-4" style={{ backgroundImage: 'linear-gradient(to right, #1a1a1a, #1D4ED8, #2563EB)' }}>
            Pourquoi choisir Omegapack ?
          </h2>
          <p className="mx-auto max-w-2xl text-sm sm:text-base md:text-lg text-neutral-600 px-4">
            Nous combinons savoir-faire traditionnel et innovation pour créer des emballages d&apos;exception
          </p>
        </div>

        {/* Features Icons - IQOS Style - Responsive */}
        <div className="mb-10 sm:mb-12 md:mb-16 grid gap-6 sm:gap-8 grid-cols-1 sm:grid-cols-3">
          {[
            {
              icon: (
                <svg className="h-8 w-8 sm:h-10 sm:w-10 md:h-12 md:w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
                </svg>
              ),
              title: "L'emballage rapide",
              desc: "Livraison express sous 48h pour toutes vos commandes.",
            },
            {
              icon: (
                <svg className="h-8 w-8 sm:h-10 sm:w-10 md:h-12 md:w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              ),
              title: "12 mois de garantie",
              desc: "Garantie qualité de 12 mois sur tous nos produits.",
            },
            {
              icon: (
                <svg className="h-8 w-8 sm:h-10 sm:w-10 md:h-12 md:w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
              ),
              title: "Gamme de produits",
              desc: "Plus de 500 références en stock pour tous vos besoins.",
            },
          ].map((feature, index) => (
            <div key={index} className="text-center">
              <div className="mb-3 sm:mb-4 inline-flex h-14 w-14 sm:h-16 sm:w-16 md:h-20 md:w-20 items-center justify-center rounded-full" style={{ background: 'linear-gradient(135deg, #2563EB, #1D4ED8)', color: '#1a1a1a' }}>
                {feature.icon}
              </div>
              <h3 className="mb-1.5 sm:mb-2 text-base sm:text-lg md:text-xl font-black text-neutral-900">{feature.title}</h3>
              <p className="text-xs sm:text-sm text-neutral-600 px-4 sm:px-0">{feature.desc}</p>
            </div>
          ))}
        </div>

        <div className="grid gap-4 sm:gap-6 md:gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              title: "Pureté & Transparence",
              desc: "Verre hautement clarifié pour révéler la couleur et la brillance de vos produits.",
              icon: "✨",
            },
            {
              title: "Personnalisation",
              desc: "Formes, gravures et teintes sur mesure pour une présence de marque unique.",
              icon: "🎨",
            },
            {
              title: "Durabilité",
              desc: "Verre recyclable à l'infini et supply chain optimisée pour réduire l'empreinte carbone.",
              icon: "♻️",
            },
            {
              title: "Production Européenne",
              desc: "Fabrication 100% européenne garantissant qualité et traçabilité.",
              icon: "🇪🇺",
            },
            {
              title: "Innovation Continue",
              desc: "R&D permanente pour des solutions d'emballage toujours plus performantes.",
              icon: "🚀",
            },
            {
              title: "Service Client Premium",
              desc: "Accompagnement personnalisé de la conception à la livraison.",
              icon: "⭐",
            },
          ].map((feature) => (
            <div
              key={feature.title}
              className="group relative overflow-hidden rounded-2xl sm:rounded-3xl border-2 p-5 sm:p-6 md:p-8 shadow-lg sm:shadow-xl backdrop-blur-xl transition-all hover:scale-[1.02] sm:hover:scale-105 hover:-translate-y-1 sm:hover:-translate-y-2 animate-glow-pulse"
              style={{ borderColor: '#2563EB40', background: 'linear-gradient(to bottom right, rgba(255,255,255,0.9), rgba(37,99,235,0.05))' }}
            >
              <div className="absolute -inset-1 rounded-2xl sm:rounded-3xl opacity-0 blur-lg sm:blur-xl transition-opacity group-hover:opacity-100" style={{ background: 'radial-gradient(circle, rgba(37,99,235,0.3), transparent)' }}></div>

              <div className="relative">
                <div className="mb-4 sm:mb-5 md:mb-6 inline-flex h-12 w-12 sm:h-14 sm:w-14 md:h-16 md:w-16 items-center justify-center rounded-xl sm:rounded-2xl shadow-lg text-xl sm:text-2xl transition-transform group-hover:scale-110 group-hover:rotate-6 sm:group-hover:rotate-12" style={{ background: 'linear-gradient(135deg, #2563EB, #1D4ED8)' }}>
                  {feature.icon}
                </div>
                <h3 className="mb-2 sm:mb-3 text-base sm:text-lg md:text-xl font-black" style={{ color: '#1a1a1a' }}>{feature.title}</h3>
                <p className="text-xs sm:text-sm md:text-base leading-relaxed text-neutral-600">{feature.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Section - Yellow Theme - Responsive */}
      <section id="faq" className="relative mx-auto max-w-4xl px-4 sm:px-6 pb-12 sm:pb-16 md:pb-24 lg:pb-32">
        <div className="mb-8 sm:mb-12 md:mb-16 text-center">
          <div className="mb-3 sm:mb-4 inline-flex items-center gap-1.5 sm:gap-2 rounded-full border-2 px-2.5 sm:px-3 md:px-4 py-1 sm:py-1.5 md:py-2 text-[10px] sm:text-xs md:text-sm font-bold shadow-lg" style={{ borderColor: '#2563EB40', background: 'linear-gradient(to right, #2563EB10, #1D4ED810)', color: '#1D4ED8' }}>
            ❓ FAQ
          </div>
          <h2 className="mb-2 sm:mb-3 md:mb-4 text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-transparent bg-clip-text px-4" style={{ backgroundImage: 'linear-gradient(to right, #1a1a1a, #1D4ED8, #2563EB)' }}>
            Questions Fréquentes
          </h2>
          <p className="mx-auto max-w-2xl text-sm sm:text-base md:text-lg text-neutral-600 px-4">
            Tout ce que vous devez savoir sur nos produits et services
          </p>
        </div>

        <div className="space-y-3 sm:space-y-4">
          {[
            {
              q: "Quels types de bouteilles proposez-vous ?",
              a: "Nous proposons une large gamme de bouteilles en verre pour huiles, jus, vins, spiritueux et produits cosmétiques. Chaque collection est disponible en plusieurs tailles et peut être personnalisée selon vos besoins.",
            },
            {
              q: "Proposez-vous la personnalisation ?",
              a: "Oui ! Nous offrons des services de personnalisation complets : gravure laser, sérigraphie, étiquetage, et même création de moules sur mesure pour des formes uniques. Notre équipe vous accompagne dans votre projet.",
            },
            {
              q: "Quelle est la quantité minimum de commande ?",
              a: "La quantité minimum varie selon le produit et le niveau de personnalisation. Pour les bouteilles standards, nous acceptons les commandes à partir de 100 unités. Contactez-nous pour un devis personnalisé.",
            },
            {
              q: "Vos bouteilles sont-elles écologiques ?",
              a: "Absolument ! Nos bouteilles sont fabriquées en verre 100% recyclable et recyclé. Nous optimisons notre chaîne logistique pour réduire l'empreinte carbone et privilégions la production européenne.",
            },
            {
              q: "Quels sont les délais de livraison ?",
              a: "Pour les produits standards en stock, comptez 5-10 jours ouvrés. Pour les commandes personnalisées, les délais varient de 4 à 8 semaines selon la complexité. Nous vous fournirons un planning précis lors de votre commande.",
            },
            {
              q: "Comment obtenir un devis ?",
              a: "Utilisez notre formulaire de contact ci-dessous en précisant vos besoins (type de bouteille, quantité, personnalisation). Notre équipe commerciale vous répondra sous 24h avec un devis détaillé.",
            },
          ].map((faq, index) => (
            <details
              key={index}
              className="group overflow-hidden rounded-2xl border-2 shadow-lg backdrop-blur-xl transition-all hover:shadow-xl animate-glow-pulse"
              style={{ borderColor: '#2563EB40', background: 'rgba(255,255,255,0.9)' }}
            >
              <summary className="flex cursor-pointer items-center justify-between p-4 sm:p-6 font-bold text-neutral-900 transition-colors" style={{ cursor: 'pointer' }}>
                <span className="flex items-center gap-2 sm:gap-3 text-sm sm:text-base lg:text-lg pr-2">
                  <span className="flex h-7 w-7 sm:h-8 sm:w-8 flex-shrink-0 items-center justify-center rounded-full text-xs sm:text-sm text-white shadow-lg" style={{ background: 'linear-gradient(135deg, #2563EB, #1D4ED8)' }}>
                    {index + 1}
                  </span>
                  {faq.q}
                </span>
                <svg
                  className="h-5 w-5 sm:h-6 sm:w-6 flex-shrink-0 transition-transform group-open:rotate-180"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  style={{ color: '#1D4ED8' }}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </summary>
              <div className="border-t p-4 sm:p-6" style={{ borderColor: '#2563EB20', background: 'linear-gradient(to bottom right, #2563EB05, #1D4ED810)' }}>
                <p className="text-sm sm:text-base leading-relaxed text-neutral-700">{faq.a}</p>
              </div>
            </details>
          ))}
        </div>
      </section>

      {/* Contact Section - Yellow Theme - Responsive */}
      <section id="contact" className="relative mx-auto max-w-6xl px-4 sm:px-6 pb-12 sm:pb-16 md:pb-24 lg:pb-32">
        <div className="mb-8 sm:mb-12 md:mb-16 text-center">
          <div className="mb-3 sm:mb-4 inline-flex items-center gap-1.5 sm:gap-2 rounded-full border-2 px-2.5 sm:px-3 md:px-4 py-1 sm:py-1.5 md:py-2 text-[10px] sm:text-xs md:text-sm font-bold shadow-lg" style={{ borderColor: '#2563EB40', background: 'linear-gradient(to right, #2563EB10, #1D4ED810)', color: '#1D4ED8' }}>
            📧 Contact
          </div>
          <h2 className="mb-2 sm:mb-3 md:mb-4 text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-transparent bg-clip-text px-4" style={{ backgroundImage: 'linear-gradient(to right, #1a1a1a, #1D4ED8, #2563EB)' }}>
            Contactez-nous
          </h2>
          <p className="mx-auto max-w-2xl text-sm sm:text-base md:text-lg text-neutral-600 px-4">
            Une question ? Un projet ? Notre équipe est à votre écoute
          </p>
        </div>

        <div className="grid gap-4 sm:gap-6 md:gap-8 grid-cols-1 lg:grid-cols-2">
          {/* Contact Info - Responsive */}
          <div className="space-y-4 sm:space-y-6">
            <div className="overflow-hidden rounded-2xl sm:rounded-3xl border-2 p-5 sm:p-6 md:p-8 text-white shadow-xl sm:shadow-2xl animate-glow-pulse" style={{ borderColor: '#2563EB', background: 'linear-gradient(135deg, #2563EB, #1D4ED8, #1D4ED8)' }}>
              <h3 className="mb-4 sm:mb-5 md:mb-6 text-lg sm:text-xl md:text-2xl font-black">Nos Coordonnées</h3>

              <div className="space-y-4 sm:space-y-5 md:space-y-6">
                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="flex h-10 w-10 sm:h-11 sm:w-11 md:h-12 md:w-12 flex-shrink-0 items-center justify-center rounded-xl sm:rounded-2xl backdrop-blur" style={{ background: 'rgba(255,255,255,0.2)' }}>
                    <svg className="h-5 w-5 sm:h-5.5 sm:w-5.5 md:h-6 md:w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <div className="mb-0.5 sm:mb-1 text-xs sm:text-sm font-bold" style={{ color: 'rgba(255,255,255,0.8)' }}>Adresse</div>
                    <div className="text-sm sm:text-base font-medium">123 Rue de l&apos;Emballage<br />75001 Paris, France</div>
                  </div>
                </div>

                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="flex h-10 w-10 sm:h-11 sm:w-11 md:h-12 md:w-12 flex-shrink-0 items-center justify-center rounded-xl sm:rounded-2xl backdrop-blur" style={{ background: 'rgba(255,255,255,0.2)' }}>
                    <svg className="h-5 w-5 sm:h-5.5 sm:w-5.5 md:h-6 md:w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <div className="mb-0.5 sm:mb-1 text-xs sm:text-sm font-bold" style={{ color: 'rgba(255,255,255,0.8)' }}>Email</div>
                    <a href="mailto:contact@omegapack.fr" className="text-sm sm:text-base font-medium hover:underline">
                      contact@omegapack.fr
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="flex h-10 w-10 sm:h-11 sm:w-11 md:h-12 md:w-12 flex-shrink-0 items-center justify-center rounded-xl sm:rounded-2xl backdrop-blur" style={{ background: 'rgba(255,255,255,0.2)' }}>
                    <svg className="h-5 w-5 sm:h-5.5 sm:w-5.5 md:h-6 md:w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <div className="mb-0.5 sm:mb-1 text-xs sm:text-sm font-bold" style={{ color: 'rgba(255,255,255,0.8)' }}>Téléphone</div>
                    <a href="tel:+33123456789" className="text-sm sm:text-base font-medium hover:underline">
                      +33 1 23 45 67 89
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="flex h-10 w-10 sm:h-11 sm:w-11 md:h-12 md:w-12 flex-shrink-0 items-center justify-center rounded-xl sm:rounded-2xl backdrop-blur" style={{ background: 'rgba(255,255,255,0.2)' }}>
                    <svg className="h-5 w-5 sm:h-5.5 sm:w-5.5 md:h-6 md:w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <div className="mb-0.5 sm:mb-1 text-xs sm:text-sm font-bold" style={{ color: 'rgba(255,255,255,0.8)' }}>Horaires</div>
                    <div className="text-sm sm:text-base font-medium">Lun - Ven: 9h - 18h<br />Sam: 10h - 16h</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form - Yellow Theme - Responsive */}
          <div className="overflow-hidden rounded-2xl sm:rounded-3xl border-2 p-5 sm:p-6 md:p-8 shadow-xl sm:shadow-2xl backdrop-blur-xl" style={{ borderColor: '#2563EB40', background: 'rgba(255,255,255,0.95)' }}>
            <h3 className="mb-4 sm:mb-5 md:mb-6 text-lg sm:text-xl md:text-2xl font-black text-neutral-900">Envoyez-nous un message</h3>

            {formStatus === "success" && (
              <div className="mb-6 animate-in fade-in slide-in-from-top-4 rounded-2xl border-2 p-4" style={{ borderColor: '#2563EB', background: 'linear-gradient(to bottom right, #2563EB10, #1D4ED820)' }}>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full text-xl" style={{ background: '#2563EB' }}>✅</div>
                  <div>
                    <div className="font-bold" style={{ color: '#1D4ED8' }}>Message envoyé !</div>
                    <div className="text-sm text-neutral-700">{formMessage}</div>
                  </div>
                </div>
              </div>
            )}

            {formStatus === "error" && (
              <div className="mb-6 animate-in fade-in slide-in-from-top-4 rounded-2xl border-2 border-red-200 bg-red-50 p-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-red-500 text-xl">❌</div>
                  <div>
                    <div className="font-bold text-red-900">Erreur</div>
                    <div className="text-sm text-red-700">{formMessage}</div>
                  </div>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
              <div>
                <label className="mb-1.5 sm:mb-2 block text-xs sm:text-sm font-bold text-neutral-700">
                  Nom complet <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full rounded-lg sm:rounded-xl border-2 bg-white px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base text-neutral-900 transition-all focus:outline-none focus:ring-4"
                  style={{ borderColor: '#e5e5e5' }}
                  onFocus={(e) => { e.currentTarget.style.borderColor = '#2563EB'; e.currentTarget.style.boxShadow = '0 0 0 4px rgba(37,99,235,0.1)'; }}
                  onBlur={(e) => { e.currentTarget.style.borderColor = '#e5e5e5'; e.currentTarget.style.boxShadow = 'none'; }}
                  placeholder="Jean Dupont"
                />
              </div>

              <div>
                <label className="mb-1.5 sm:mb-2 block text-xs sm:text-sm font-bold text-neutral-700">
                  Email <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full rounded-lg sm:rounded-xl border-2 bg-white px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base text-neutral-900 transition-all focus:outline-none focus:ring-4"
                  style={{ borderColor: '#e5e5e5' }}
                  onFocus={(e) => { e.currentTarget.style.borderColor = '#2563EB'; e.currentTarget.style.boxShadow = '0 0 0 4px rgba(37,99,235,0.1)'; }}
                  onBlur={(e) => { e.currentTarget.style.borderColor = '#e5e5e5'; e.currentTarget.style.boxShadow = 'none'; }}
                  placeholder="jean.dupont@example.com"
                />
              </div>

              <div>
                <label className="mb-1.5 sm:mb-2 block text-xs sm:text-sm font-bold text-neutral-700">
                  Téléphone
                </label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full rounded-lg sm:rounded-xl border-2 bg-white px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base text-neutral-900 transition-all focus:outline-none focus:ring-4"
                  style={{ borderColor: '#e5e5e5' }}
                  onFocus={(e) => { e.currentTarget.style.borderColor = '#2563EB'; e.currentTarget.style.boxShadow = '0 0 0 4px rgba(37,99,235,0.1)'; }}
                  onBlur={(e) => { e.currentTarget.style.borderColor = '#e5e5e5'; e.currentTarget.style.boxShadow = 'none'; }}
                  placeholder="+33 1 23 45 67 89"
                />
              </div>

              <div>
                <label className="mb-1.5 sm:mb-2 block text-xs sm:text-sm font-bold text-neutral-700">
                  Sujet <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full rounded-lg sm:rounded-xl border-2 bg-white px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base text-neutral-900 transition-all focus:outline-none focus:ring-4"
                  style={{ borderColor: '#e5e5e5' }}
                  onFocus={(e) => { e.currentTarget.style.borderColor = '#2563EB'; e.currentTarget.style.boxShadow = '0 0 0 4px rgba(37,99,235,0.1)'; }}
                  onBlur={(e) => { e.currentTarget.style.borderColor = '#e5e5e5'; e.currentTarget.style.boxShadow = 'none'; }}
                  placeholder="Demande de devis"
                />
              </div>

              <div>
                <label className="mb-1.5 sm:mb-2 block text-xs sm:text-sm font-bold text-neutral-700">
                  Message <span className="text-red-500">*</span>
                </label>
                <textarea
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full rounded-lg sm:rounded-xl border-2 bg-white px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base text-neutral-900 transition-all focus:outline-none focus:ring-4 resize-none"
                  style={{ borderColor: '#e5e5e5' }}
                  onFocus={(e) => { e.currentTarget.style.borderColor = '#2563EB'; e.currentTarget.style.boxShadow = '0 0 0 4px rgba(37,99,235,0.1)'; }}
                  onBlur={(e) => { e.currentTarget.style.borderColor = '#e5e5e5'; e.currentTarget.style.boxShadow = 'none'; }}
                  placeholder="Décrivez votre projet..."
                />
              </div>

              <button
                type="submit"
                disabled={formStatus === "loading"}
                className="group relative w-full overflow-hidden rounded-xl sm:rounded-2xl px-6 sm:px-8 py-3 sm:py-4 text-sm sm:text-base font-bold text-white shadow-xl sm:shadow-2xl transition-all hover:scale-105 sm:hover:scale-110 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100"
                style={{ background: 'linear-gradient(135deg, #2563EB, #1D4ED8, #1D4ED8)', boxShadow: '0 15px 40px rgba(37,99,235,0.3)' }}
                onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 20px 50px rgba(37,99,235,0.5)'}
                onMouseLeave={(e) => e.currentTarget.style.boxShadow = '0 15px 40px rgba(37,99,235,0.3)'}
              >
                <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full"></div>
                <span className="relative flex items-center justify-center gap-2" style={{ color: '#1a1a1a' }}>
                  {formStatus === "loading" ? (
                    <>
                      <div className="h-4 w-4 sm:h-5 sm:w-5 animate-spin rounded-full border-2 border-neutral-900 border-t-transparent"></div>
                      <span className="hidden sm:inline">Envoi en cours...</span>
                      <span className="sm:hidden">Envoi...</span>
                    </>
                  ) : (
                    <>
                      📧 <span className="hidden sm:inline">Envoyer le message</span>
                      <span className="sm:hidden">Envoyer</span>
                    </>
                  )}
                </span>
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </main>
  );
}


