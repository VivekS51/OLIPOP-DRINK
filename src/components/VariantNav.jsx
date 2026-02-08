import React from 'react'
import { ChevronUp, ChevronDown } from 'lucide-react'
import { useStore, DRINKS } from '../store'
import { motion, AnimatePresence } from 'framer-motion'

export default function VariantNav() {
    const { currentVariantIndex, nextVariant, prevVariant, isDarkMode } = useStore()
    const total = DRINKS.length

    // Format index with leading zero (e.g., 01, 02)
    const formattedIndex = (currentVariantIndex + 1).toString().padStart(2, '0')

    return (
        <div className={`fixed right-8 top-1/2 -translate-y-1/2 z-30 flex flex-col items-center gap-4 transition-colors duration-500 ${isDarkMode ? 'text-white' : 'text-black'}`}>

            {/* Large Index Number */}
            <div className="mb-4 relative h-24 w-24 flex items-center justify-center overflow-hidden">
                <AnimatePresence mode="popLayout">
                    <motion.span
                        key={currentVariantIndex}
                        initial={{ y: 50, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -50, opacity: 0 }}
                        transition={{ duration: 0.5, ease: "circOut" }}
                        className="text-6xl font-display font-bold opacity-30 absolute"
                    >
                        {formattedIndex}
                    </motion.span>
                </AnimatePresence>
            </div>

            <div className="h-16 w-[1px] bg-current opacity-20"></div>

            <div className="flex flex-col gap-6 items-center">
                <button
                    onClick={() => prevVariant(total)}
                    className="group flex flex-col items-center gap-1 opacity-50 hover:opacity-100 transition-opacity"
                >
                    <ChevronUp size={20} className="group-hover:-translate-y-1 transition-transform" />
                    <span className="text-[10px] tracking-widest font-mono writing-vertical-rl">PREV</span>
                </button>

                <div className="w-[1px] h-8 bg-current opacity-20"></div>

                <button
                    onClick={() => nextVariant(total)}
                    className="group flex flex-col items-center gap-1 opacity-50 hover:opacity-100 transition-opacity"
                >
                    <span className="text-[10px] tracking-widest font-mono writing-vertical-rl">NEXT</span>
                    <ChevronDown size={20} className="group-hover:translate-y-1 transition-transform" />
                </button>
            </div>
        </div>
    )
}
