import React from 'react'
import { motion } from 'framer-motion'

const BENEFITS = [
    { title: 'Plant Fiber', desc: 'Prebiotics support a healthy microbiome.' },
    { title: 'Botanicals', desc: 'Chamomile, Kudzu Root, and Marshmallow Root.' },
    { title: 'Low Sugar', desc: 'Only 2-5g of sugar per can.' },
]

export default function Ingredients({ variant }) {
    return (
        <section id="ingredients" className="py-24 px-8 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/20 pointer-events-none"></div>

            <div className="container mx-auto">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center text-3xl md:text-4xl font-bold mb-16"
                >
                    What's Inside Matters
                </motion.h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {BENEFITS.map((b, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.2 }}
                            viewport={{ once: true }}
                            className="p-8 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-white/30 transition-colors"
                        >
                            <h3 className={`text-xl font-bold mb-4 ${variant.color}`}>{b.title}</h3>
                            <p className="opacity-70 leading-relaxed">{b.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
