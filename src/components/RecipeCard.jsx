import React from 'react'
import { LuChefHat } from "react-icons/lu";
const RecipeCard = ({ title, description, image }) => {

    return (
        <>
            <div
                className="relative group  w-[150px] h-[240px] sm:h-auto sm:w-[200px] md:h-auto md:w-[230px] lg:h-auto lg:w-[280px] bg-gray-50 rounded-xl md:rounded-2xl shadow-md hover:shadow-xl hover:scale-[1.02] transition-all duration-300 overflow-hidden"
            >
                {/* Static Header */}
                <header className=" px-2 py-2 md:px-4 md:pt-4 h-15 md:h-19">
                    <h4 className=" text-[15px] md:text-xl font-semibold text-gray-800 pb-1 leading-snug">
                        {title.split(' ').slice(0, 2).join(' ')}<br />
                        {title.split(' ').slice(2).join(' ')}
                    </h4>
                </header>

                {/* Image */}
                <figure className=" px-2 md:px-4 pt-2">
                    <img
                        src={image}
                        alt={title}
                        className="rounded-2xl w-full object-cover  h-[120px] md:h-[260px]"
                    />
                </figure>

                {/* Hover Overlay with Brighter Gradient */}
                <div className="absolute top-0 left-0 right-0 h-[200px] bg-gradient-to-b from-orange-400 via-orange-300 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 px-4 py-3 text-white text-left z-10">
                    <h4 className="text-[15px] md:text-xl  font-semibold text-white pb-1">{title}</h4>
                    <p className="text-sm mt-1 font-medium">{description}</p>
                </div>

                {/* Footer CTA */}
                <footer className="px-4 pb-5">
                    <a
                        href="#"
                        className="flex flex-row items-center justify-between bg-gray-950 rounded-2xl  mt-2  px-2 py-1 md:mt-4 md:py-2 md:px-3 transition-colors hover:bg-gray-800"
                    >
                        <span className="text-white text-sm font-medium">
                            <span className="block lg:hidden">View</span>
                            <span className="hidden lg:block">See Complete Recipe</span>
                        </span>

                        <LuChefHat
                            size={24}
                            className="px-1 text-orange-400 bg-white rounded-full"
                        />
                    </a>
                </footer>
            </div>
        </>
    )
}

export default RecipeCard