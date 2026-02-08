import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus } from 'lucide-react'

const QAS = [
    { q: 'Is this actually healthy?', a: 'Yes! It contains 9g of plant fiber and only 2-5g of sugar.' },
    { q: 'Does it have caffeine?', a: 'Some flavors like Vintage Cola do have green tea caffeine (50mg). Fruit flavors are caffeine-free.' },
    { q: 'Where do you ship?', a: 'We ship to all 50 states in the US.' },
]

export default function FAQ({ variant }) {
    const [openIndex, setOpenIndex] = useState(null)

    return (
        <section id="faq" className="py-24 px-8 max-w-3xl mx-auto">
            <h2 className="text-center text-3xl font-bold mb-12">FAQ</h2>

            <div className="flex flex-col gap-4">
                {QAS.map((qa, i) => (
                    <div key={i} className="border-b border-white/20 pb-4">
                        <button
                            onClick={() => setOpenIndex(openIndex === i ? null : i)}
                            className="flex justify-between items-center w-full text-left py-2 hover:opacity-70 transition-opacity"
                        >
                            <span className="font-medium text-lg">{qa.q}</span>
                            <Plus className={`transition-transform duration-300 ${openIndex === i ? 'rotate-45' : ''}`} />
                        </button>
                        <AnimatePresence>
                            {openIndex === i && (
                                <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: 'auto', opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    className="overflow-hidden"
                                >
                                    <p className="py-4 opacity-70">{qa.a}</p>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                ))}
            </div>
        </section>
    )
}
