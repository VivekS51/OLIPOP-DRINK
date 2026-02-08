import React from 'react'
import { motion } from 'framer-motion'
import { useStore } from '../store'

export default function ProductInfo({ variant }) {
    const { isDarkMode } = useStore()

    return (
        <section id="product" className={`py-24 px-8 ${isDarkMode ? 'bg-black text-white' : 'bg-white text-black'}`}>
            <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                >
                    <h3 className="text-xl font-display font-bold uppercase tracking-widest mb-4 opacity-60">The Olipop Story</h3>
                    <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">
                        A New Kind of Soda.<br />
                        <span className={variant.color}>Vintage Taste, Modern Health.</span>
                    </h2>
                    <p className="text-lg leading-relaxed opacity-80 mb-6">
                        We've spent years crafting a drink that's as healthy for your gut as it is delicious for your taste buds. {variant.description}
                    </p>
                    <p className="text-lg leading-relaxed opacity-80">
                        Our sodas are made with plant fiber, prebiotics, and botanicals to support your digestive health.
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="relative aspect-square rounded-3xl overflow-hidden bg-gray-900/10"
                >
                    {variant.productShot ? (
                        <img
                            src={variant.productShot}
                            alt={`${variant.name} Product Shot`}
                            className="w-full h-full object-cover"
                        />
                    ) : (
                        <>
                            <div className={`w-full h-full ${variant.bgColor} opacity-20`}></div>
                            <div className="absolute inset-0 flex items-center justify-center text-4xl font-bold opacity-30 uppercase tracking-tighter">
                                {variant.name} SHOT
                            </div>
                        </>
                    )}
                </motion.div>

            </div>
        </section>
    )
}
