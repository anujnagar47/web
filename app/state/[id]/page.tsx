'use client';

import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { STATE_DETAILS, MOCK_PRODUCTS } from '@/lib/data';
import { notFound } from 'next/navigation';
import { use, useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ShieldCheck, Award, Star } from 'lucide-react';

export default function StatePage({ params }: { params: Promise<{ id: string }> }) {
    const [id, setId] = useState<string | null>(null);

    useEffect(() => {
        params.then((unwrappedParams) => {
            setId(unwrappedParams.id);
        });
    }, [params]);

    if (!id) return null;

    const stateData = STATE_DETAILS[id];

    if (!stateData) {
        return notFound();
    }

    const stateProducts = MOCK_PRODUCTS.filter(p => p.state === stateData.name);

    return (
        <div className="min-h-screen flex flex-col bg-background font-sans">
            <Header />

            <main className="flex-grow">
                {/* Hero Section */}
                <div className="relative h-[60vh] flex items-center justify-center overflow-hidden">
                    <div className="absolute inset-0">
                        {/* Note: Using img tag for simplicity in mock, use next/image in prod */}
                        <img src={stateData.heroImage} alt={stateData.name} className="w-full h-full object-cover brightness-50" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                    </div>

                    <div className="relative z-10 text-center text-white px-4 animate-fade-in-up">
                        <Link href="/map" className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-6 transition-colors">
                            <ArrowLeft className="w-4 h-4" /> Back to Map
                        </Link>
                        <h1 className="text-5xl md:text-7xl font-serif font-bold mb-4">{stateData.name}</h1>
                        <p className="text-xl md:text-2xl font-light text-white/90 italic">&quot;{stateData.tagline}&quot;</p>
                    </div>
                </div>

                <div className="container mx-auto px-4 py-16">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
                        {/* Story Section */}
                        <div className="lg:col-span-2 space-y-12">
                            <section>
                                <h2 className="text-3xl font-serif font-bold text-foreground mb-6">The Story of {stateData.name}</h2>
                                <div className="prose prose-lg text-foreground/70 leading-relaxed">
                                    <p>{stateData.story}</p>
                                </div>
                            </section>

                            <section>
                                <h2 className="text-2xl font-serif font-bold text-foreground mb-6">Famous Crafts</h2>
                                <div className="flex flex-wrap gap-4">
                                    {stateData.famousProducts.map((prod, i) => (
                                        <div key={i} className="px-6 py-3 rounded-full bg-orange-50 border border-orange-100 text-orange-800 font-medium">
                                            {prod}
                                        </div>
                                    ))}
                                </div>
                            </section>

                            <section>
                                <div className="flex items-center justify-between mb-6">
                                    <h2 className="text-2xl font-serif font-bold text-foreground">Featured Products</h2>
                                    <Link href="/categories" className="text-primary hover:underline underline-offset-4">View All</Link>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                    {stateProducts.length > 0 ? (
                                        stateProducts.map((product) => (
                                            <Link href={`/product/${product.id}`} key={product.id} className="group flex flex-col bg-white rounded-xl border border-border overflow-hidden hover:shadow-lg transition-all">
                                                <div className="aspect-[4/3] overflow-hidden bg-gray-100">
                                                    <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                                </div>
                                                <div className="p-4">
                                                    <h3 className="font-medium text-foreground group-hover:text-primary transition-colors">{product.name}</h3>
                                                    <div className="mt-2 flex items-center justify-between">
                                                        <span className="font-bold">₹{product.price.toLocaleString('en-IN')}</span>
                                                        <div className="flex items-center gap-1 text-xs text-green-700">
                                                            <Award className="w-3 h-3" /> {product.swadeshiRank} Rank
                                                        </div>
                                                    </div>
                                                </div>
                                            </Link>
                                        ))
                                    ) : (
                                        <div className="col-span-2 p-8 text-center bg-gray-50 rounded-lg border border-dashed border-gray-300">
                                            <p className="text-gray-500">More authentic products from {stateData.name} coming soon.</p>
                                        </div>
                                    )}
                                </div>
                            </section>
                        </div>

                        {/* Sidebar */}
                        <aside className="space-y-8">
                            <div className="p-6 rounded-2xl bg-white border border-border shadow-sm">
                                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                                    <ShieldCheck className="w-5 h-5 text-green-600" />
                                    Top Verified Sellers
                                </h3>
                                <div className="space-y-4">
                                    {stateData.topSellers.map((seller, i) => (
                                        <div key={i} className="flex items-center justify-between pb-3 border-b border-gray-100 last:border-0 last:pb-0">
                                            <div>
                                                <p className="font-medium text-sm">{seller.name}</p>
                                                <p className="text-xs text-gray-500">Verified since 20XX</p>
                                            </div>
                                            <div className="flex flex-col items-end">
                                                <span className="text-xs font-bold text-green-700">{seller.rank} Score</span>
                                                {seller.verified && <span className="text-[10px] bg-green-100 text-green-800 px-1.5 py-0.5 rounded">GST ✅</span>}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <button className="w-full mt-6 py-2.5 rounded-lg bg-gray-900 text-white text-sm font-medium hover:bg-gray-800 transition-colors">
                                    View All Sellers
                                </button>
                            </div>

                            <div className="p-6 rounded-2xl bg-blue-50 border border-blue-100">
                                <h3 className="font-bold text-blue-900 mb-2">Did You Know?</h3>
                                <p className="text-sm text-blue-800/80 leading-relaxed">
                                    {stateData.name} contributes significantly to India's handicraft exports. Every purchase here directly supports artisan families.
                                </p>
                            </div>
                        </aside>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
