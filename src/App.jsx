import React, { useEffect } from 'react'
import { useStore, DRINKS } from './store'
import LoadingScreen from './components/LoadingScreen'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import VariantNav from './components/VariantNav'
import ProductInfo from './components/ProductInfo'
import Ingredients from './components/Ingredients'
import Nutrition from './components/Nutrition'
import Reviews from './components/Reviews'
import FAQ from './components/FAQ'
import Footer from './components/Footer'
import Lenis from 'lenis'

function App() {
    const { isDarkMode, currentVariantIndex } = useStore()
    const variant = DRINKS[currentVariantIndex]

    useEffect(() => {
        const lenis = new Lenis()

        function raf(time) {
            lenis.raf(time)
            requestAnimationFrame(raf)
        }

        requestAnimationFrame(raf)

        return () => {
            lenis.destroy()
        }
    }, [])

    useEffect(() => {
        if (isDarkMode) {
            document.documentElement.classList.add('dark')
        } else {
            document.documentElement.classList.remove('dark')
        }
    }, [isDarkMode])

    return (
        <div className={`min-h-screen transition-colors duration-500 ${isDarkMode ? 'bg-brand-dark text-white' : 'bg-brand-light text-black'}`}>
            <LoadingScreen />
            <Navbar />

            <main className="relative">
                <Hero variant={variant} />
                <VariantNav />

                <div className="relative z-10 bg-inherit pt-20">
                    <ProductInfo variant={variant} />
                    <Ingredients variant={variant} />
                    <Nutrition variant={variant} />
                    <Reviews variant={variant} />
                    <FAQ variant={variant} />
                    <Footer />
                </div>
            </main>
        </div>
    )
}

export default App
