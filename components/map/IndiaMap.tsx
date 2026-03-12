'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import Link from 'next/link';
import { INDIA_STATES, MAP_WIDTH, MAP_HEIGHT } from './constants';



export function IndiaMap() {
    const [hoveredState, setHoveredState] = useState<string | null>(null);

    return (
        <div className="relative w-full h-[80vh] flex items-center justify-center bg-orange-50/10 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-green-50/20 pointer-events-none" />

            {/* Map Container */}
            <div className="relative z-10 w-full max-w-4xl aspect-[4/5]">
                <motion.svg
                    viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
                    className="w-full h-full drop-shadow-2xl"
                    style={{ filter: 'drop-shadow(0px 10px 20px rgba(0,0,0,0.1))' }}
                    animate={{
                        scale: [1, 1.01, 1],
                    }}
                    transition={{
                        duration: 5,
                        ease: "easeInOut",
                        repeat: Infinity,
                        repeatType: "reverse"
                    }}
                >
                    {INDIA_STATES.map((state) => (
                        <Link href={`/state/${state.id.toLowerCase()}`} key={state.id}>
                            <motion.path
                                d={state.path}
                                fill={hoveredState === state.id ? '#D35400' : '#F9FAF7'}
                                stroke={hoveredState === state.id ? '#D35400' : '#E0E0E0'}
                                strokeWidth={hoveredState === state.id ? "3" : "2"}
                                initial={{ opacity: 0, pathLength: 0 }}
                                animate={{
                                    opacity: 1,
                                    pathLength: 1,
                                    fill: hoveredState === state.id ? '#FDEBD0' : '#FFFFFF',
                                    scale: hoveredState === state.id ? 1.02 : 1
                                }}
                                transition={{ duration: 0.5 }}
                                onMouseEnter={() => setHoveredState(state.id)}
                                onMouseLeave={() => setHoveredState(null)}
                                className="cursor-pointer transition-colors duration-300 ease-out outline-none"
                                style={{ originX: "50%", originY: "50%" }}
                            />
                        </Link>
                    ))}
                </motion.svg>

                {/* Info Box */}
                {hoveredState && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="absolute top-10 right-10 bg-white/90 backdrop-blur-md p-6 rounded-2xl shadow-xl border border-orange-100 max-w-xs"
                    >
                        <h3 className="text-2xl font-serif font-bold text-primary mb-2">
                            {INDIA_STATES.find(s => s.id === hoveredState)?.name}
                        </h3>
                        <p className="text-sm text-foreground/70 italic">
                            &quot;{INDIA_STATES.find(s => s.id === hoveredState)?.description}&quot;
                        </p>
                        <div className="mt-4 flex items-center gap-2 text-xs font-semibold text-green-700 uppercase tracking-wider">
                            <span className="w-2 h-2 rounded-full bg-green-600 animate-pulse" />
                            Verified Authentic
                        </div>
                    </motion.div>
                )}
            </div>

            {/* Background Decor */}
            <div className="absolute bottom-10 left-10 text-foreground/10 text-9xl font-serif font-black select-none pointer-events-none">
                INDIA
            </div>
        </div>
    );
}
