import React from 'react'
import recipe1 from '../assets/images/recipe/recipe1.jpg'

const RecipeDetailsBanner = () => {
    return (
        <div className="relative px-4 md:px-6 lg:px-8">
            {/* Hero Banner */}
            <img
                src={recipe1}
                alt="Hero Banner"
                className="w-full rounded-2xl h-[200px] md:h-[250px] lg:h-[300px] object-cover"
            />

            {/* Overlay Text */}
            <div className="absolute top-1/4 left-12 md:left-20 lg:left-28">
                <p className='text-white'>Let's Cook</p>
                <h1 className="text-2xl md:text-5xl lg:text-6xl font-bold text-white drop-shadow-lg">
                    Explore <br />
                    <span className="text-orange-400">Culinary</span> Insights
                </h1>
            </div>
        </div>
    )
}

export default RecipeDetailsBanner