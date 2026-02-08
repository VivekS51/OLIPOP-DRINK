import React from 'react'

export default function Nutrition({ variant }) {
    return (
        <section id="nutrition" className="py-24 px-8 flex justify-center">
            <div className="bg-white text-black p-8 rounded-xl max-w-md w-full shadow-2xl font-sans border-4 border-black">
                <h2 className="text-4xl font-black border-b-8 border-black pb-2 mb-2">Nutrition Facts</h2>
                <p className="text-sm font-bold border-b border-black pb-1 mb-1">1 serving per container</p>
                <div className="flex justify-between border-b-4 border-black pb-2 mb-2">
                    <span className="font-bold text-lg">Serving size</span>
                    <span className="font-bold text-lg">1 Can (355ml)</span>
                </div>
                <div className="flex justify-between items-end border-b-4 border-black pb-1 mb-1">
                    <div>
                        <span className="font-black text-xs block">Amount per serving</span>
                        <span className="font-black text-3xl">Calories</span>
                    </div>
                    <span className="font-black text-4xl">35</span>
                </div>

                <div className="border-b border-black py-1 flex justify-between">
                    <span className="font-bold">Total Fat 0g</span>
                    <span className="font-bold">0%</span>
                </div>
                <div className="border-b border-black py-1 flex justify-between">
                    <span className="font-bold">Sodium 25mg</span>
                    <span className="font-bold">1%</span>
                </div>
                <div className="border-b border-black py-1 flex justify-between">
                    <span className="font-bold">Total Carbohydrate 12g</span>
                    <span className="font-bold">4%</span>
                </div>
                <div className="border-b border-black py-1 pl-4 flex justify-between">
                    <span>Dietary Fiber 9g</span>
                    <span className="font-bold">32%</span>
                </div>
                <div className="border-b border-black py-1 pl-4 flex justify-between">
                    <span>Total Sugars 2g</span>
                </div>

                <p className="mt-4 text-xs">
                    Not a significant source of saturated fat, trans fat, cholesterol, vitamin D, calcium, iron, and potassium.
                </p>
            </div>
        </section>
    )
}
