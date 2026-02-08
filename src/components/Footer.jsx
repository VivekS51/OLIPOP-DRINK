import React from 'react'

export default function Footer() {
    return (
        <footer className="bg-black text-white py-16 px-8 border-t border-white/10">
            <div className="container mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
                <div className="text-2xl font-display font-bold">OLIPOP</div>

                <div className="flex gap-8 text-sm opacity-60">
                    <a href="#" className="hover:opacity-100">About</a>
                    <a href="#" className="hover:opacity-100">Contact</a>
                    <a href="#" className="hover:opacity-100">Privacy</a>
                    <a href="#" className="hover:opacity-100">Terms</a>
                </div>

                <div className="text-xs opacity-40">
                    &copy; 2026 Olipop Inc. All rights reserved.
                </div>
            </div>
        </footer>
    )
}
