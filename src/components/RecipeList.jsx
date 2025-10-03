import React, { useState } from 'react'
import recipe1c from '../assets/images/recipe/recipe1c.jpg'
import RecipeCard from './RecipeCard'
import { FaAngleRight, FaAngleLeft } from "react-icons/fa";


const recipes = [
    {
        title: "Fresh Salad With Tahini Sauce",
        description: "A refreshing mix of greens topped with creamy tahini dressing.",
        image: recipe1c
    },
    {
        title: "Grilled Veggie Delight",
        description: "Charred vegetables with herbs and olive oil.",
        image: recipe1c
    },
    {
        title: "Spicy Chickpea Bowl",
        description: "Protein-packed chickpeas with a spicy twist.",
        image: recipe1c
    },
    {
        title: "Zesty Quinoa Medley",
        description: "Quinoa tossed with citrus and fresh herbs.",
        image: recipe1c
    },
    {
        title: "Fresh Salad With Tahini Sauce",
        description: "A refreshing mix of greens topped with creamy tahini dressing.",
        image: recipe1c
    },
    {
        title: "Grilled Veggie Delight",
        description: "Charred vegetables with herbs and olive oil.",
        image: recipe1c
    },
    {
        title: "Spicy Chickpea Bowl",
        description: "Protein-packed chickpeas with a spicy twist.",
        image: recipe1c
    },
    {
        title: "Zesty Quinoa Medley",
        description: "Quinoa tossed with citrus and fresh herbs.",
        image: recipe1c
    },
    {
        title: "Fresh Salad With Tahini Sauce",
        description: "A refreshing mix of greens topped with creamy tahini dressing.",
        image: recipe1c
    },
    {
        title: "Grilled Veggie Delight",
        description: "Charred vegetables with herbs and olive oil.",
        image: recipe1c
    },
    {
        title: "Spicy Chickpea Bowl",
        description: "Protein-packed chickpeas with a spicy twist.",
        image: recipe1c
    },
    {
        title: "Zesty Quinoa Medley",
        description: "Quinoa tossed with citrus and fresh herbs.",
        image: recipe1c
    }
]

const RecipeList = () => {

    const [currentPage, setCurrentPage] = useState(1)

    // Pagination 
    const itemPerPage = 8;
    const startIndex = (currentPage - 1) * itemPerPage;

    const totalPage = Math.ceil(recipes.length / itemPerPage);
    const paginated = recipes.slice(startIndex, startIndex + itemPerPage)

    const nextPage = () => {
        setCurrentPage((prev) => prev < totalPage ? prev + 1 : totalPage)
    }

    const prevPage = () => {
        setCurrentPage((prev) => prev > 1 ? prev - 1 : currentPage)
    }

    return (
        <section className="p-6 min-h-screen my-6">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6 justify-items-center">
                {paginated.map((recipe, index) => (
                    <RecipeCard key={index} title={recipe.title} description={recipe.description} image={recipe.image} />
                ))}
            </div>
            <div className="flex flex-row items-center justify-center gap-8 mt-10">
                <button className='text-orange-400' onClick={prevPage}><FaAngleLeft /></button>
                <div className="text-[15px] flex gap-2.5">
                    {currentPage} <span>/</span> {totalPage}
                </div>
                <button className='text-orange-400' onClick={nextPage}><FaAngleRight /></button>
            </div>
        </section>
    )
}

export default RecipeList