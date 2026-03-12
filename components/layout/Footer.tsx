import Link from 'next/link';
import { Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

export function Footer() {
    return (
        <footer className="bg-white border-t border-border/40 pt-16 pb-8">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
                    {/* Brand */}
                    <div className="space-y-4">
                        <Link href="/" className="flex items-center gap-2 group">
                            <span className="text-xl font-serif font-bold tracking-tight text-foreground">
                                Bhoovan<span className="text-primary">Mart</span>
                            </span>
                        </Link>
                        <p className="text-sm text-foreground/60 leading-relaxed max-w-xs">
                            India’s Swadeshi-first marketplace. Empowering local makers, celebrating cultural identity, and building a self-reliant India.
                        </p>
                    </div>

                    {/* Shop */}
                    <div>
                        <h3 className="font-semibold text-foreground mb-4">Shop</h3>
                        <ul className="space-y-2 text-sm text-foreground/60">
                            <li><Link href="/categories" className="hover:text-primary transition-colors">All Categories</Link></li>
                            <li><Link href="/map" className="hover:text-primary transition-colors">Shop by State</Link></li>
                            <li><Link href="/sellers" className="hover:text-primary transition-colors">Our Makers</Link></li>
                            <li><Link href="/new" className="hover:text-primary transition-colors">New Arrivals</Link></li>
                        </ul>
                    </div>

                    {/* Support */}
                    <div>
                        <h3 className="font-semibold text-foreground mb-4">Support</h3>
                        <ul className="space-y-2 text-sm text-foreground/60">
                            <li><Link href="/help" className="hover:text-primary transition-colors">Help Center</Link></li>
                            <li><Link href="/track" className="hover:text-primary transition-colors">Track Order</Link></li>
                            <li><Link href="/returns" className="hover:text-primary transition-colors">Returns & Refunds</Link></li>
                            <li><Link href="/contact" className="hover:text-primary transition-colors">Contact Us</Link></li>
                        </ul>
                    </div>

                    {/* Connect */}
                    <div>
                        <h3 className="font-semibold text-foreground mb-4">Connect</h3>
                        <div className="flex gap-4 text-foreground/60 mb-4">
                            <a href="#" className="hover:text-primary transition-colors"><Facebook className="w-5 h-5" /></a>
                            <a href="#" className="hover:text-primary transition-colors"><Twitter className="w-5 h-5" /></a>
                            <a href="#" className="hover:text-primary transition-colors"><Instagram className="w-5 h-5" /></a>
                            <a href="#" className="hover:text-primary transition-colors"><Linkedin className="w-5 h-5" /></a>
                        </div>
                        <p className="text-xs text-foreground/40">
                            © 2026 BhoovanMart. Made with ❤️ in India.
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
}
