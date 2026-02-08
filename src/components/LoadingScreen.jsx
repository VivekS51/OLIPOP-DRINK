import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useStore } from '../store'

export default function LoadingScreen() {
    const { loading, setLoading } = useStore()
    const [progress, setProgress] = useState(0)

    useEffect(() => {
        // Simulate loading
        const timer = setInterval(() => {
            setProgress(old => {
                if (old >= 100) {
                    clearInterval(timer)
                    setTimeout(() => setLoading(false), 500)
                    return 100
                }
                return old + 2
            })
        }, 30)

        return () => clearInterval(timer)
    }, [setLoading])

    return (
        <AnimatePresence>
            {loading && (
                <motion.div
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black text-white"
                >
                    <div className="mb-4 text-4xl font-display tracking-wider">OLIPOP</div>
                    <div className="w-64 h-1 bg-gray-800 rounded-full overflow-hidden">
                        <motion.div
                            className="h-full bg-white"
                            style={{ width: `${progress}%` }}
                        />
                    </div>
                    <div className="mt-2 text-xs font-mono">{progress}%</div>
                </motion.div>
            )}
        </AnimatePresence>
    )
}
