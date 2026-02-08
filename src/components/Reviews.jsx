import React from 'react'

const TESTIMONIALS = [
    { user: '@sodagirl99', text: 'This literally changed my life. I haven\'t touched a regular cola in months.' },
    { user: '@healthy_hacker', text: 'Tastes exactly like the real thing but without the sugar crash.' },
    { user: '@mom_approves', text: 'Finally a soda I can give my kids without feeling guilty!' },
]

export default function Reviews({ variant }) {
    return (
        <section id="reviews" className="py-24 px-8">
            <div className="container mx-auto">
                <h2 className="text-center text-3xl font-bold mb-16 uppercase tracking-widest">Love from the Community</h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {TESTIMONIALS.map((t, i) => (
                        <div key={i} className="bg-white/5 p-6 rounded-xl border border-white/10">
                            <div className="flex gap-1 mb-4 text-yellow-500">
                                {'★'.repeat(5)}
                            </div>
                            <p className="mb-4 italic opacity-90">"{t.text}"</p>
                            <div className={`text-sm font-bold ${variant.color}`}>{t.user}</div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
