import React from 'react'
import RecipeDetailsBanner from '../components/recipeDetailsBanner'
import RecipeInfo from '../components/recipeInfo'
import RecipeAbout from '../components/RecipeAbout'
import Ingredients from '../components/Ingredients'
import Instructions from '../components/Instructions'

const recipeDetails = () => {
    return (
        <>
            <RecipeDetailsBanner />
            <RecipeInfo />
            <RecipeAbout />
            <Ingredients />
            <Instructions />
        </>
    )
}

export default recipeDetails