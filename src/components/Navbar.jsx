import React from 'react'
import { useStore } from '../store'
import { Moon, Sun } from 'lucide-react'

const LINKS = ['Product', 'Ingredients', 'Nutrition', 'Reviews', 'FAQ', 'Contact']

export default function Navbar() {
    const { isDarkMode, toggleTheme } = useStore()

    return (
        <nav className={`fixed top-0 left-0 w-full z-40 px-8 py-6 flex justify-between items-center transition-colors duration-300 ${isDarkMode ? 'text-white' : 'text-black'}`}>
            <div className="text-2xl font-display font-bold tracking-tighter">OLIPOP</div>

            <div className="hidden md:flex items-center gap-8">
                {LINKS.map(link => (
                    <a key={link} href={`#${link.toLowerCase()}`} className="text-sm font-medium tracking-wide hover:opacity-70 transition-opacity">
                        {link}
                    </a>
                ))}

                <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-gray-200/20 transition-colors">
                    {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
                </button>
            </div>
        </nav>
    )
}
