import React, { useState } from 'react';
import recipe1c from '../assets/images/recipe/recipe1c.jpg'
import { IoPlay } from "react-icons/io5";
import { FaAngleRight, FaAngleLeft } from "react-icons/fa";

const InstructionsList = [
    "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Nulla inventore ex, fugit error ea earum consequatur harum placeat molestias reprehenderit",
    "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Nulla inventore ex, fugit error ea earum consequatur harum placeat molestias reprehenderit",
    "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Nulla inventore ex, fugit error ea earum consequatur harum placeat molestias reprehenderit",
    "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Nulla inventore ex, fugit error ea earum consequatur harum placeat molestias reprehenderit",
    "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Nulla inventore ex, fugit error ea earum consequatur harum placeat molestias reprehenderit",
    "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Nulla inventore ex, fugit error ea earum consequatur harum placeat molestias reprehenderit",
    "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Nulla inventore ex, fugit error ea earum consequatur harum placeat molestias reprehenderit",
    "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Nulla inventore ex, fugit error ea earum consequatur harum placeat molestias reprehenderit"
]
const Instructions = () => {
    const [currentPage, setCurrentPage] = useState(1)

    // Pagination 
    const itemPerPage = 3;
    const startIndex = (currentPage - 1) * itemPerPage;

    const totalPage = Math.ceil(InstructionsList.length / itemPerPage);
    const paginated = InstructionsList.slice(startIndex, startIndex + itemPerPage)

    const nextPage = () => {
        setCurrentPage((prev) => prev < totalPage ? prev + 1 : totalPage)
    }

    const prevPage = () => {
        setCurrentPage((prev) => prev > 1 ? prev - 1 : currentPage)
    }

    return (
        <section className="my-10 px-4 md:px-8">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">

                {/* Left: Instructions */}
                <div className="md:col-span-9 space-y-6">
                    <h3 className="text-2xl font-semibold">
                        Cooking <span className="text-orange-400">Instructions</span>
                    </h3>

                    <div className="p-2 w-full">
                        <ul className="space-y-6">
                            {paginated.map((item, i) => {
                                const globalIndex = (currentPage - 1) * itemPerPage + i + 1;
                                return (
                                    <li key={i}>
                                        <div className="flex items-start justify-center gap-4 bg-gray-50 p-5 rounded-lg">
                                            <h5 className="text-orange-400 text-xl font-bold ">{String(globalIndex).padStart(2, '0')}</h5>
                                            <p className="text-gray-950 text-base text-[16px] sm:text-[17px]">
                                                {item}
                                            </p>
                                        </div>
                                    </li>
                                )
                            })}
                        </ul>
                    </div>

                    <div className="flex flex-row items-center justify-center gap-8 mt-10">
                        <button className='text-orange-400' onClick={prevPage}><FaAngleLeft /></button>
                        <div className="text-[15px] flex gap-2.5">
                            {currentPage} <span>/</span> {totalPage}
                        </div>
                        <button className='text-orange-400' onClick={nextPage}><FaAngleRight /></button>
                    </div>
                </div>

                {/* Right: Sidebar Card */}
                <div className="md:col-span-3 w-full max-w-sm mx-auto bg-gray-50 shadow-xl rounded-xl p-3 relative">
                    {/* Thumbnail Image */}
                    <img
                        src={recipe1c}
                        alt="recipeVideo"
                        className="w-full  h-64 sm:h-auto rounded-lg object-cover"
                    />

                    {/* Play Icon Overlay */}
                    <div className="absolute inset-0 flex items-center justify-center rounded-lg">
                        <IoPlay className="text-4xl text-orange-400 bg-black/30 rounded-full  hover:scale-110 transition-transform duration-200" />
                    </div>
                </div>

            </div>
        </section>
    );
};

export default Instructions;
