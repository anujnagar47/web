'use client';

import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { MOCK_PRODUCTS } from '@/lib/data';
import { Filter, Star, Heart, Award, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

export default function CategoriesPage() {
    const [selectedFilter, setSelectedFilter] = useState('popular');

    return (
        <div className="min-h-screen flex flex-col bg-background font-sans">
            <Header />

            <main className="flex-grow container mx-auto px-4 py-8">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row justify-between items-end mb-8 gap-4 border-b border-border/40 pb-6">
                    <div>
                        <h1 className="text-3xl font-serif font-bold text-foreground mb-2">Explore Categories</h1>
                        <p className="text-foreground/60">Discover authentic products from makers across India.</p>
                    </div>

                    <div className="flex items-center gap-2">
                        <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white border border-border hover:border-primary/50 transition-colors text-sm font-medium">
                            <Filter className="w-4 h-4" /> Filters
                        </button>
                        <select
                            className="px-4 py-2 rounded-lg bg-white border border-border hover:border-primary/50 focus:outline-none focus:ring-1 focus:ring-primary/50 text-sm font-medium"
                            value={selectedFilter}
                            onChange={(e) => setSelectedFilter(e.target.value)}
                        >
                            <option value="popular">Most Popular</option>
                            <option value="swadeshi">Swadeshi Rank</option>
                            <option value="new">Newly Listed</option>
                        </select>
                    </div>
                </div>

                {/* Content Grid */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* Sidebar Filters */}
                    <aside className="hidden md:block space-y-8">
                        <div>
                            <h3 className="font-semibold mb-4">Categories</h3>
                            <ul className="space-y-2 text-sm text-foreground/70">
                                <li><label className="flex items-center gap-2"><input type="checkbox" className="rounded text-primary focus:ring-primary" /> Garments</label></li>
                                <li><label className="flex items-center gap-2"><input type="checkbox" className="rounded text-primary focus:ring-primary" /> Handicrafts</label></li>
                                <li><label className="flex items-center gap-2"><input type="checkbox" className="rounded text-primary focus:ring-primary" /> Home Decor</label></li>
                                <li><label className="flex items-center gap-2"><input type="checkbox" className="rounded text-primary focus:ring-primary" /> Ayurveda</label></li>
                            </ul>
                        </div>

                        <div>
                            <h3 className="font-semibold mb-4">Price Range</h3>
                            <input type="range" className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary" />
                            <div className="flex justify-between text-xs text-foreground/60 mt-2">
                                <span>₹100</span>
                                <span>₹50,000+</span>
                            </div>
                        </div>

                        <div>
                            <h3 className="font-semibold mb-4">Swadeshi Rank</h3>
                            <ul className="space-y-2 text-sm text-foreground/70">
                                <li><label className="flex items-center gap-2"><input type="radio" name="rank" className="text-primary focus:ring-primary" /> 90+ (Gold)</label></li>
                                <li><label className="flex items-center gap-2"><input type="radio" name="rank" className="text-primary focus:ring-primary" /> 80+ (Silver)</label></li>
                            </ul>
                        </div>
                    </aside>

                    {/* Product Grid */}
                    <div className="md:col-span-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {MOCK_PRODUCTS.map((product) => (
                            <Link href={`/product/${product.id}`} key={product.id} className="group flex flex-col bg-white rounded-xl border border-border overflow-hidden hover:shadow-lg hover:border-primary/30 transition-all duration-300">
                                <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
                                    <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                    <div className="absolute top-2 right-2 p-1.5 rounded-full bg-white/80 backdrop-blur-sm hover:bg-white text-foreground/60 hover:text-red-500 transition-colors">
                                        <Heart className="w-4 h-4" />
                                    </div>
                                    {product.swadeshiRank >= 90 && (
                                        <div className="absolute top-2 left-2 px-2 py-1 rounded-md bg-green-600/90 backdrop-blur-sm text-white text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
                                            <Award className="w-3 h-3" /> Gold Tier
                                        </div>
                                    )}
                                </div>

                                <div className="p-4 flex-grow flex flex-col">
                                    <div className="flex justify-between items-start mb-2">
                                        <div>
                                            <h3 className="font-medium text-foreground group-hover:text-primary transition-colors line-clamp-1">{product.name}</h3>
                                            <p className="text-xs text-foreground/60">{product.seller} • {product.state}</p>
                                        </div>
                                    </div>

                                    <div className="mt-auto pt-4 flex items-center justify-between border-t border-dashed border-border/60">
                                        <span className="font-serif font-bold text-lg">₹{product.price.toLocaleString('en-IN')}</span>
                                        <div className="flex items-center gap-1 text-xs font-medium text-green-700 bg-green-50 px-2 py-1 rounded-full">
                                            {product.swadeshiRank} Score
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
