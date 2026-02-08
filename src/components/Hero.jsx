import React, { useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useStore, DRINKS } from '../store'
import { ArrowRight, ShoppingBag } from 'lucide-react'

export default function Hero({ variant }) {
    const { isDarkMode } = useStore()

    // Animation variants for text transition
    const textVariants = {
        initial: { opacity: 0, y: 20 },
        enter: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.33, 1, 0.68, 1] } },
        exit: { opacity: 0, y: -20, transition: { duration: 0.5, ease: [0.33, 1, 0.68, 1] } }
    }

    // Parallax effect on scroll
    // Since we are using an animated WebP background, we'll apply a subtle parallax to the image container
    // to give it that "tied to scroll" feel even if frame scrubbing isn't possible.

    return (
        <section className="relative h-screen w-full overflow-hidden flex items-center">
            {/* Background Layer */}
            <div className="absolute inset-0 z-0">
                <AnimatePresence mode="popLayout">
                    <motion.img
                        key={variant.id}
                        src={variant.asset}
                        alt={`${variant.name} background`}
                        initial={{ opacity: 0, scale: 1.1 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 1 }}
                        className="w-full h-full object-cover"
                    />
                </AnimatePresence>

                {/* Overlay Gradient for readability */}
                <div className={`absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent pointer-events-none ${isDarkMode ? 'opacity-100' : 'opacity-60'}`} />
            </div>

            {/* Content Layer */}
            <div className="relative z-10 container mx-auto px-8 grid grid-cols-12 h-full items-center">

                {/* Left Text Block */}
                <div className="col-span-12 md:col-span-5 flex flex-col justify-center h-full pt-20">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={variant.id}
                            variants={textVariants}
                            initial="initial"
                            animate="enter"
                            exit="exit"
                            className="text-white"
                        >
                            <h1 className="text-[120px] leading-[0.85] font-display font-black tracking-tighter mix-blend-overlay opacity-90">
                                {variant.name}
                            </h1>
                            <h2 className="text-4xl font-light tracking-[0.2em] mt-2 mb-6 opacity-90">
                                {variant.subtitle}
                            </h2>
                            <p className="text-lg md:text-xl font-light leading-relaxed max-w-md opacity-80 mb-10">
                                {variant.description}
                            </p>

                            <div className="flex gap-4">
                                <button className={`group relative px-8 py-4 rounded-full overflow-hidden border border-white/30 backdrop-blur-sm transition-all hover:border-white hover:bg-white/10`}>
                                    <span className="relative z-10 flex items-center gap-2 font-medium tracking-wide">
                                        ADD TO CART <ShoppingBag size={18} />
                                    </span>
                                </button>

                                <button className={`group relative px-8 py-4 rounded-full overflow-hidden bg-white text-black transition-all hover:scale-105 active:scale-95`}>
                                    <span className="relative z-10 flex items-center gap-2 font-bold tracking-wide">
                                        LEARN MORE <ArrowRight size={18} />
                                    </span>
                                </button>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* Center Area (Empty for visual focus) */}
                <div className="hidden md:block col-span-5"></div>

                {/* Right Side - handled by VariantNav component generally, but could be here */}
            </div>

            {/* Social Icons Bottom Center */}
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-6 z-20">
                {['Twitter', 'Instagram', 'Facebook'].map(social => (
                    <a key={social} href="#" className="text-white/60 hover:text-white transition-colors text-xs uppercase tracking-widest">
                        {social}
                    </a>
                ))}
            </div>
        </section>
    )
}
