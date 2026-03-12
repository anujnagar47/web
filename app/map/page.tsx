import { IndiaMap } from '@/components/map/IndiaMap';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';

export default function MapPage() {
    return (
        <div className="min-h-screen flex flex-col bg-background font-sans">
            <Header />

            <main className="flex-grow flex flex-col relative overflow-hidden">
                {/* Background Gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-orange-50/30 via-white to-green-50/30 -z-10" />

                <div className="container mx-auto px-4 py-8 flex-grow flex flex-col items-center">
                    <div className="text-center mb-8 animate-fade-in-up">
                        <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
                            Explore India by State
                        </h1>
                        <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
                            Hover over a state to discover its unique story, crafts, and heritage.
                            <br />
                            <span className="text-primary font-medium">&quot;Every state has a story. Every product has a maker.&quot;</span>
                        </p>
                    </div>

                    <div className="w-full max-w-5xl flex-grow flex items-center justify-center">
                        <IndiaMap />
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
