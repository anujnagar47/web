'use client';

import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { MOCK_PRODUCTS } from '@/lib/data';
import { notFound } from 'next/navigation';
import { use, useEffect, useState } from 'react';
import Link from 'next/link';
import { ShieldCheck, Star, Heart, Share2, Truck, MapPin, Award } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
    const [id, setId] = useState<string | null>(null);

    // Interaction states
    const [pincode, setPincode] = useState('');
    const [deliveryStatus, setDeliveryStatus] = useState<string | null>(null);

    useEffect(() => {
        params.then((unwrappedParams) => {
            setId(unwrappedParams.id);
        });
    }, [params]);

    if (!id) return null;

    const product = MOCK_PRODUCTS.find(p => p.id === id);

    if (!product) {
        return notFound();
    }

    const checkDelivery = () => {
        if (pincode.length === 6) {
            setDeliveryStatus('Delivery available by 4th Feb');
        } else {
            setDeliveryStatus('Please enter a valid 6-digit PIN');
        }
    };

    return (
        <div className="min-h-screen flex flex-col bg-background font-sans">
            <Header />

            <main className="flex-grow container mx-auto px-4 py-8">
                {/* Breadcrumb */}
                <nav className="text-sm text-foreground/60 mb-8">
                    <Link href="/" className="hover:text-primary">Home</Link> /
                    <Link href="/categories" className="hover:text-primary mx-1">Categories</Link> /
                    <Link href={`/state/${product.state.substring(0, 2).toLowerCase()}`} className="hover:text-primary mx-1">{product.state}</Link> /
                    <span className="text-foreground mx-1">{product.name}</span>
                </nav>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    {/* Image Section */}
                    <div className="space-y-4">
                        <div className="aspect-square rounded-2xl overflow-hidden bg-gray-100 border border-border">
                            <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                        </div>
                        <div className="grid grid-cols-4 gap-4">
                            {[1, 2, 3, 4].map((i) => (
                                <div key={i} className="aspect-square rounded-lg bg-gray-100 border border-border cursor-pointer hover:border-primary/50">
                                    {/* Thumbnail placeholders */}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Details Section */}
                    <div className="space-y-8">
                        <div>
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-50 text-orange-800 text-xs font-bold uppercase tracking-wider mb-4 border border-orange-100">
                                <MapPin className="w-3 h-3" /> Crafted in {product.state}
                            </div>
                            <h1 className="text-4xl font-serif font-bold text-foreground mb-2">{product.name}</h1>

                            <div className="flex items-center gap-4 text-sm">
                                <div className="flex items-center gap-1 text-yellow-500">
                                    <Star className="w-4 h-4 fill-current" />
                                    <span className="font-bold text-foreground">{product.rating}</span>
                                    <span className="text-foreground/60">(124 reviews)</span>
                                </div>
                                <span className="text-foreground/30">|</span>
                                <div className="flex items-center gap-1 text-green-700 font-medium">
                                    <ShieldCheck className="w-4 h-4" /> Swadeshi Verified
                                </div>
                            </div>
                        </div>

                        <hr className="border-border/60" />

                        <div className="flex items-end gap-6">
                            <div>
                                <p className="text-sm text-foreground/60 mb-1">State of Origin (Primary)</p>
                                <p className="text-2xl font-serif font-bold text-primary">{product.state}</p>
                            </div>
                            <div className="h-12 w-px bg-border/60" />
                            <div>
                                <p className="text-sm text-foreground/60 mb-1">Price</p>
                                <p className="text-xl font-bold text-foreground">₹{product.price.toLocaleString('en-IN')}</p>
                            </div>
                        </div>

                        <div className="p-6 rounded-xl bg-gray-50 border border-border/60 space-y-4">
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center font-serif font-bold text-primary text-xl">
                                    {product.seller.charAt(0)}
                                </div>
                                <div>
                                    <p className="text-sm text-foreground/60">Sold by</p>
                                    <h4 className="font-bold text-lg">{product.seller}</h4>
                                    <div className="flex items-center gap-2 mt-1">
                                        <span className="text-xs px-2 py-0.5 rounded bg-green-100 text-green-800 font-medium">GST Registered</span>
                                        <span className="text-xs text-foreground/60">Since 2015</span>
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-center gap-2 text-sm text-foreground/70 bg-white p-3 rounded-lg border border-border/40">
                                <Award className="w-4 h-4 text-orange-500" />
                                <span>This seller is ranked in the top <strong>5%</strong> for authenticity.</span>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div className="flex gap-4">
                                <button className="flex-1 py-4 rounded-full bg-primary text-white font-bold hover:bg-primary/90 transition-all shadow-lg shadow-primary/25">
                                    Add to Cart
                                </button>
                                <button className="p-4 rounded-full border border-border text-foreground/80 hover:bg-gray-50 transition-colors">
                                    <Heart className="w-6 h-6" />
                                </button>
                                <button className="p-4 rounded-full border border-border text-foreground/80 hover:bg-gray-50 transition-colors">
                                    <Share2 className="w-6 h-6" />
                                </button>
                            </div>
                        </div>

                        {/* Delivery Checker */}
                        <div className="space-y-2">
                            <label className="text-sm font-medium flex items-center gap-2">
                                <Truck className="w-4 h-4" /> Check Delivery Availability
                            </label>
                            <div className="flex gap-2">
                                <input
                                    type="text"
                                    placeholder="Enter PIN Code"
                                    className="px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-1 focus:ring-primary/50 text-sm"
                                    value={pincode}
                                    onChange={(e) => setPincode(e.target.value)}
                                    maxLength={6}
                                />
                                <button
                                    onClick={checkDelivery}
                                    className="px-4 py-2 rounded-lg bg-foreground text-white text-sm font-medium hover:bg-foreground/90"
                                >
                                    Check
                                </button>
                            </div>
                            {deliveryStatus && (
                                <p className="text-sm text-green-700 font-medium animate-pulse">{deliveryStatus}</p>
                            )}
                        </div>

                        <div className="prose prose-sm text-foreground/70">
                            <h3 className="text-foreground font-serif font-bold">Product Story</h3>
                            <p>
                                This authentic {product.name} is handcrafted by skilled artisans from {product.state}.
                                Made using traditional techniques passed down through generations, each piece tells a story of cultural heritage and swadeshi pride.
                                By purchasing this product, you are directly supporting the livelihood of local craftsmen.
                            </p>
                            <ul>
                                <li>100% Handcrafted</li>
                                <li>Authentic Materials</li>
                                <li>Direct from Maker</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
