import { create } from 'zustand'

export const useStore = create((set) => ({
    currentVariantIndex: 0,
    isDarkMode: true,
    loading: true,

    setVariantIndex: (index) => set({ currentVariantIndex: index }),
    toggleTheme: () => set((state) => ({ isDarkMode: !state.isDarkMode })),
    setLoading: (status) => set({ loading: status }),

    nextVariant: (totalVariants) => set((state) => ({
        currentVariantIndex: (state.currentVariantIndex + 1) % totalVariants
    })),

    prevVariant: (totalVariants) => set((state) => ({
        currentVariantIndex: (state.currentVariantIndex - 1 + totalVariants) % totalVariants
    })),
}))

import cherryAsset from '../assets/cherry_flow.webp'
import cherryShot from '../assets/cherry_short.png'
import grapeAsset from '../assets/grape_flow.webp'
import gingerAsset from '../assets/ginger_flow.webp'

export const DRINKS = [
    {
        id: 'cherry',
        name: 'CHERRY',
        subtitle: 'COLA',
        description: 'A modern take on a classic soda with a perfect blend of sweet and tart, full of nostalgic flavor.',
        color: 'text-brand-cherry',
        bgColor: 'bg-brand-cherry',
        asset: cherryAsset,
        productShot: cherryShot,
        theme: 'dark'
    },
    {
        id: 'grape',
        name: 'GRAPE',
        subtitle: 'SODA',
        description: 'A modern functional soda brand inspired by classic flavors but made with better ingredients.',
        color: 'text-brand-grape',
        bgColor: 'bg-brand-grape',
        asset: grapeAsset,
        theme: 'dark'
    },
    {
        id: 'ginger',
        name: 'LEMON',
        subtitle: 'GINGER SODA',
        description: 'Bright and refreshing citrus soda with natural lemon spark and crisp bubbles.',
        color: 'text-brand-ginger',
        bgColor: 'bg-brand-ginger',
        asset: gingerAsset,
        theme: 'dark'
    }
]
