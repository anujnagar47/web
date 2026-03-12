'use client';

import Link from 'next/link';
import { Search, ShoppingBag, User, Menu, Map } from 'lucide-react';
import { useState } from 'react';

export function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <header className="sticky top-0 z-50 w-full backdrop-blur-md bg-background/80 border-b border-border/40 supports-[backdrop-filter]:bg-background/60">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                {/* Mobile Menu */}
                <button
                    className="lg:hidden p-2 -ml-2 text-foreground/80 hover:text-primary transition-colors"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                    <Menu className="h-6 w-6" />
                </button>

                {/* Logo */}
                <Link href="/" className="flex items-center gap-2 group">
                    <div className="relative flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors">
                        <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                    </div>
                    <span className="text-xl md:text-2xl font-serif font-bold tracking-tight text-foreground">
                        Bhoovan<span className="text-primary">Mart</span>
                    </span>
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden lg:flex items-center gap-8">
                    <Link href="/categories" className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">
                        Categories
                    </Link>
                    <Link href="/map" className="flex items-center gap-1.5 text-sm font-medium text-foreground/80 hover:text-primary transition-colors">
                        <Map className="w-4 h-4" />
                        India Map
                    </Link>
                    <Link href="/sellers" className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">
                        Our Makers
                    </Link>
                </nav>

                {/* Actions */}
                <div className="flex items-center gap-2 md:gap-4">
                    <button className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-muted/50 hover:bg-muted/80 transition-colors text-sm text-foreground/60 w-40 md:w-64 cursor-text text-left">
                        <Search className="w-4 h-4" />
                        <span className="truncate">Search for Swadeshi products...</span>
                    </button>

                    <button className="p-2 text-foreground/80 hover:text-primary transition-colors relative">
                        <ShoppingBag className="w-5 h-5" />
                        <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-primary border-2 border-background" />
                    </button>

                    <button className="p-2 text-foreground/80 hover:text-primary transition-colors">
                        <User className="w-5 h-5" />
                    </button>
                </div>
            </div>
        </header>
    );
}
