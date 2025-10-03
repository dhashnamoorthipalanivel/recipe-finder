import React from 'react'
import Navbar from './components/Navbar'
import Mainbanner from './components/Mainbanner'
import Filterbar from './components/Filterbar'
import RecipeList from './components/RecipeList'
import FooterArea from './components/FooterArea'
import RecipeDetails from './pages/recipeDetails'



const App = () => {
  return (
    <>
      <div className="font-lato">
        <Navbar />
        <div className="mx-auto">
          <Mainbanner />
          <Filterbar />
          <RecipeList />
        </div>
        <div className="mx-auto">
         <RecipeDetails />
        </div>
        <FooterArea />
      </div>
    </>
  )
}

export default App