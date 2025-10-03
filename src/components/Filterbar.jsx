import React, { useState } from 'react'
import { MdOutlineFoodBank } from "react-icons/md";

const Filterbar = () => {

    const recipeFilter = [
        "All Types",
        "Appelizers",
        "Main Courses",
        "Saleds & Sides",
        "Vegetarian Delights",
        "International Flavors",
        "Desserts & Sweets",
        "Healthy Eats",
        "Quick & Easy Supper"
    ]
    const [activeFilter, setActiveFilter] = useState("All Types");

    return (
        <>
            <div className="container mx-auto my-6 px-3">
                <h3 className='text-center text-gray-950 text-2xl font-semibold'>What to <span className='text-orange-400'>Cook</span> ?</h3>

                {/* Filter bar */}
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 justify-items-center my-6">
                    {recipeFilter.map((item, index) => {
                        const isActive = activeFilter === item;
                        return (
                            <button
                                key={index}
                                onClick={() => setActiveFilter(item)}
                                className={`flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-2xl  py-2 px-1 md:px-4 md:py-1.5 hover:bg-gray-900 transition duration-300 shadow-sm hover:shadow-md w-full
                ${isActive
                                        ? "bg-gray-900 text-white shadow-md"
                                        : "bg-gray-50 border border-gray-200 text-gray-900 hover:bg-gray-900 hover:text-white"
                                    }`}
                            >
                                <MdOutlineFoodBank
                                    size={22}
                                    className={`${isActive ? "text-orange-300" : "text-orange-400"
                                        } transition-colors`}
                                />
                                <p className=" text-sm md:text-[15px] font-medium">
                                    {item}
                                </p>
                            </button>
                        );
                    })}
                </div>
            </div>
        </>
    )
}

export default Filterbar