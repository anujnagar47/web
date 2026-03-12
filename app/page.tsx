import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { ArrowRight, ShieldCheck, Heart, Award } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-background font-sans">
      <Header />

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative pt-20 pb-32 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-orange-50/50 via-white to-green-50/50 -z-10" />
          <div className="container mx-auto px-4 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-orange-100 shadow-sm mb-8 animate-fade-in-up">
              <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
              <span className="text-sm font-medium text-orange-800 tracking-wide uppercase">Swadeshi First Platform</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-serif font-bold text-foreground mb-6 leading-tight max-w-4xl mx-auto">
              Shop India. Support India. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-orange-500">Build India.</span>
            </h1>

            <p className="text-xl text-foreground/60 max-w-2xl mx-auto mb-10 leading-relaxed">
              Discover authentic products by state, culture, and maker—not by algorithms.
              Experience the true diversity of Indian manufacturing.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/map" className="px-8 py-4 rounded-full bg-primary text-white font-medium hover:bg-primary/90 transition-all shadow-lg shadow-primary/25 flex items-center gap-2">
                Choose Your State <ArrowRight className="w-5 h-5" />
              </Link>
              <Link href="/categories" className="px-8 py-4 rounded-full bg-white text-foreground border border-border hover:bg-gray-50 transition-colors font-medium">
                Explore Categories
              </Link>
            </div>
          </div>
        </section>

        {/* Trust Bar */}
        <section className="border-y border-border/40 bg-white/50 backdrop-blur-sm">
          <div className="container mx-auto px-4 py-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { icon: ShieldCheck, label: "GST Verified Sellers", sub: "100% Authentic Business" },
                { icon: Heart, label: "Made in India", sub: "Supporting Local Makers" },
                { icon: ShieldCheck, label: "Secure Payments", sub: "UPI & Net Banking" }, // detailed icon choice
                { icon: Award, label: "Cultural Authenticity", sub: "Verified Origin" },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4 justify-center md:justify-start">
                  <div className="p-3 rounded-full bg-orange-50 text-orange-600">
                    <item.icon className="w-6 h-6" />
                  </div>
                  <div className="text-left">
                    <h4 className="font-semibold text-foreground text-sm">{item.label}</h4>
                    <p className="text-xs text-foreground/60">{item.sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Categories Grid */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-serif font-bold text-foreground mb-4">Curated Categories</h2>
              <p className="text-foreground/60 max-w-xl mx-auto">Explore the finest products from every corner of the nation.</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {['Garments', 'Handicrafts', 'Home Decor', 'Ayurveda', 'Toys', 'Spices'].map((cat, i) => (
                <Link key={i} href={`/category/${cat.toLowerCase()}`} className="group p-6 rounded-2xl border border-border hover:border-primary/50 hover:shadow-lg transition-all text-center bg-gray-50/50 hover:bg-white">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-orange-100/50 flex items-center justify-center group-hover:scale-110 transition-transform">
                    {/* Placeholder for Icons */}
                    <div className="w-8 h-8 rounded bg-orange-200/50" />
                  </div>
                  <h3 className="font-medium text-foreground group-hover:text-primary transition-colors">{cat}</h3>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
